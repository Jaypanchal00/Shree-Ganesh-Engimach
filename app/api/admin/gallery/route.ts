import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { GalleryItemModel } from "@/models/GalleryItem";
import { seedDefaultsToMongo } from "@/lib/seed";
import { DEFAULT_GALLERY_ITEMS } from "@/lib/gallery-defaults";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      success: true,
      dbConnected: false,
      items: DEFAULT_GALLERY_ITEMS.map((g, i) => ({
        ...g,
        isActive: true,
        sortOrder: i + 1,
      })),
    });
  }

  try {
    const conn = await connectDB();
    if (!conn) throw new Error("DB unavailable");
    await seedDefaultsToMongo();
    const docs = await GalleryItemModel.find()
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({
      success: true,
      dbConnected: true,
      items: docs.map((d) => ({ ...d, _id: String(d._id) })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load gallery";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        { success: false, error: "MONGODB_URI is required to save gallery items." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const src = String(body?.src || "").trim();
    const title = String(body?.title || "").trim();
    const category = String(body?.category || "Machinery").trim();
    const alt = String(body?.alt || title).trim();

    if (!src || !title) {
      return NextResponse.json(
        { success: false, error: "Image URL and title are required." },
        { status: 400 }
      );
    }

    const maxSortDoc = await GalleryItemModel.findOne()
      .sort({ sortOrder: -1 })
      .select("sortOrder")
      .lean();
    const sortOrder = (maxSortDoc?.sortOrder || 0) + 1;
    const id = `gal-${Date.now()}`;

    const created = await GalleryItemModel.create({
      id,
      src,
      alt,
      category,
      title,
      isActive: body?.isActive !== false,
      sortOrder,
    });

    revalidatePath("/gallery");

    return NextResponse.json(
      { success: true, item: { ...created.toObject(), _id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Create failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
