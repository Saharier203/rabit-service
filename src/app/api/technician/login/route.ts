import { NextResponse } from "next/server";
import { verifyPassword } from "@/lib/auth/password";
import {
  createTechnicianSessionToken,
  TECH_SESSION_COOKIE,
} from "@/lib/technician/session";
import { findTechnicianByIdentifier } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { identifier?: string; password?: string };
    const identifier = typeof body.identifier === "string" ? body.identifier.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Technician ID/Email/Phone and password are required." },
        { status: 400 }
      );
    }

    const tech = await findTechnicianByIdentifier(identifier);
    if (!tech || !verifyPassword(password, tech.passwordHash)) {
      return NextResponse.json(
        { error: "Invalid technician credentials." },
        { status: 401 }
      );
    }

    const token = createTechnicianSessionToken(tech.id, tech.email);
    const res = NextResponse.json({ technician: toPublicTechnician(tech) });
    res.cookies.set(TECH_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
