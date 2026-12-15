import { NextResponse } from "next/server";
import {
  findBookingById,
  updateBookingStatusRecord,
} from "@/lib/google-sheets/repository";
import { getTechnicianSession } from "@/lib/technician/session";
import { assignJobToTechnician } from "@/lib/technician/store";
import { isStatusTransitionAllowed, toAdminView, type BookingStatus } from "@/types/booking";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getTechnicianSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      status?: BookingStatus;
      claim?: boolean;
      note?: string;
    };

    const existing = await findBookingById(id);
    if (!existing) {
      return NextResponse.json({ error: "Job not found." }, { status: 404 });
    }

    if (body.claim) {
      await assignJobToTechnician(id, session.techId);
    }

    if (body.status) {
      if (!isStatusTransitionAllowed(existing.status, body.status)) {
        return NextResponse.json(
          { error: `Cannot transition from ${existing.status} to ${body.status}.` },
          { status: 400 }
        );
      }

      const updated = await updateBookingStatusRecord({
        bookingId: id,
        status: body.status,
        actorId: session.techId,
        customerVisibleMessage:
          body.note?.trim() ||
          `Updated by Technician ${session.techId} to ${body.status}`,
      });

      if (!updated) {
        return NextResponse.json({ error: "Job not found." }, { status: 404 });
      }

      return NextResponse.json({
        job: {
          ...toAdminView(updated),
          assignedTechnicianId: session.techId,
        },
      });
    }

    return NextResponse.json({
      job: {
        ...toAdminView(existing),
        assignedTechnicianId: session.techId,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update job status." },
      { status: 500 }
    );
  }
}
