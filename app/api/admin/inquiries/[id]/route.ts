import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Inquiry, type InquiryStatus } from "@/models/Inquiry";

const VALID_STATUSES: InquiryStatus[] = ["New", "Called", "Quoted", "Won", "Closed"];

export async function PATCH(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await props.params;
    const body = await req.json();
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        { success: false, error: "Database not configured" },
        { status: 503 }
      );
    }

    const update: Record<string, unknown> = {};
    if (body.status && VALID_STATUSES.includes(body.status)) {
      update.status = body.status;
    }
    if (typeof body.notes === "string") {
      update.notes = body.notes;
    }

    const doc = await Inquiry.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!doc) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      inquiry: { ...doc, _id: String(doc._id) },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Update failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  props: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await props.params;
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        { success: false, error: "Database not configured" },
        { status: 503 }
      );
    }

    await Inquiry.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Delete failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
