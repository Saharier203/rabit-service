import { NextResponse } from "next/server";
import { listAllBookings } from "@/lib/google-sheets/repository";
import { getTechnicianSession } from "@/lib/technician/session";
import { getJobAssignments } from "@/lib/technician/store";
import { toAdminView } from "@/types/booking";

export async function GET() {
  const session = await getTechnicianSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [bookings, assignments] = await Promise.all([
      listAllBookings(),
      getJobAssignments(),
    ]);

    const items = bookings.map((b) => ({
      ...toAdminView(b),
      assignedTechnicianId: assignments[b.booking_id] || null,
    }));

    return NextResponse.json({
      jobs: items,
      technicianId: session.techId,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load technician jobs." },
      { status: 500 }
    );
  }
}
