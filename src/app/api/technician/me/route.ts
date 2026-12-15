import { NextResponse } from "next/server";
import { z } from "zod";
import { getTechnicianSession } from "@/lib/technician/session";
import { findTechnicianById, updateTechnicianProfile } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

const updateSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  phone: z.string().min(8).max(20).optional(),
  skills: z.array(z.string()).min(1).optional(),
  areas: z.array(z.string()).min(1).optional(),
  experienceYears: z.number().min(0).max(50).optional(),
  bio: z.string().max(600).optional(),
  availability: z.enum(["available", "busy", "offline"]).optional(),
  workingDays: z.array(z.string()).optional(),
  workingHours: z.string().max(80).optional(),
});

export async function GET() {
  const session = await getTechnicianSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tech = await findTechnicianById(session.techId);
  if (!tech) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ technician: toPublicTechnician(tech) });
}

export async function PATCH(req: Request) {
  const session = await getTechnicianSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = await req.json();
    const parsed = updateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid profile data." }, { status: 400 });
    }

    const updated = await updateTechnicianProfile(session.techId, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Technician not found." }, { status: 404 });
    }

    return NextResponse.json({ technician: toPublicTechnician(updated) });
  } catch {
    return NextResponse.json({ error: "Failed to update profile." }, { status: 500 });
  }
}
