import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createTechnicianSessionToken,
  TECH_SESSION_COOKIE,
} from "@/lib/technician/session";
import { createTechnician, findTechnicianByIdentifier } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

const applySchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().min(8).max(20),
  email: z.string().email(),
  password: z.string().min(6).max(64),
  skills: z.array(z.string()).min(1),
  areas: z.array(z.string()).min(1),
  experienceYears: z.number().min(0).max(50),
  bio: z.string().max(600).optional().default(""),
});

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    const parsed = applySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please fill out all required fields properly." },
        { status: 400 }
      );
    }

    const existingEmail = await findTechnicianByIdentifier(parsed.data.email);
    if (existingEmail) {
      return NextResponse.json(
        { error: "A technician account with this email already exists." },
        { status: 409 }
      );
    }

    const existingPhone = await findTechnicianByIdentifier(parsed.data.phone);
    if (existingPhone) {
      return NextResponse.json(
        { error: "A technician account with this phone number already exists." },
        { status: 409 }
      );
    }

    const tech = await createTechnician({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      password: parsed.data.password,
      skills: parsed.data.skills,
      areas: parsed.data.areas,
      experienceYears: parsed.data.experienceYears,
      bio: parsed.data.bio,
    });

    const token = createTechnicianSessionToken(tech.id, tech.email);
    const res = NextResponse.json(
      { technician: toPublicTechnician(tech) },
      { status: 201 }
    );
    res.cookies.set(TECH_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to submit application right now." },
      { status: 500 }
    );
  }
}
