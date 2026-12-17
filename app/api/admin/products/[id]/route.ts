import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";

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
    const allowedFields = [
      "name",
      "category",
      "image",
      "images",
      "description",
      "longDescription",
      "price",
      "specs",
      "industries",
      "badge",
      "badgeColor",
      "features",
      "isActive",
      "sortOrder",
    ];
    const update: Record<string, unknown> = {};
    for (const key of allowedFields) {
      if (key in body) update[key] = body[key];
    }

    const doc = await ProductModel.findOneAndUpdate({ id }, update, {
      new: true,
    }).lean();

    if (!doc) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);

    return NextResponse.json({
      success: true,
      product: { ...doc, _id: String(doc._id) },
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

    await ProductModel.findOneAndDelete({ id });
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/sitemap-html");

    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Delete failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
