import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { GalleryItemModel } from "@/models/GalleryItem";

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
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        { success: false, error: "Database not configured" },
        { status: 503 }
      );
    }

    const body = await req.json();
    const update: Record<string, unknown> = {};
    for (const key of ["title", "alt", "category", "src", "isActive", "sortOrder"]) {
      if (key in body) update[key] = body[key];
    }

    const doc = await GalleryItemModel.findOneAndUpdate({ id }, update, {
      new: true,
    }).lean();
    if (!doc) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }

    revalidatePath("/gallery");
    return NextResponse.json({ success: true, item: { ...doc, _id: String(doc._id) } });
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

    await GalleryItemModel.findOneAndDelete({ id });
    revalidatePath("/gallery");
    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Delete failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
