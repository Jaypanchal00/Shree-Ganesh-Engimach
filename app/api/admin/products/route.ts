import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";
import { seedDefaultsToMongo } from "@/lib/seed";
import { products as DEFAULT_PRODUCTS } from "@/constants/products";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      success: true,
      dbConnected: false,
      products: DEFAULT_PRODUCTS.map((p, i) => ({
        ...p,
        isActive: true,
        sortOrder: i + 1,
      })),
    });
  }

  try {
    const conn = await connectDB();
    if (!conn) throw new Error("DB unavailable");
    await seedDefaultsToMongo();
    const docs = await ProductModel.find().sort({ sortOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({
      success: true,
      dbConnected: true,
      products: docs.map((d) => ({ ...d, _id: String(d._id) })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load products";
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
        { success: false, error: "MONGODB_URI is required to save new products." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const name = String(body?.name || "").trim();
    const category = String(body?.category || "").trim();
    const image = String(body?.image || "").trim();
    const description = String(body?.description || "").trim();

    if (!name || !category || !image || !description) {
      return NextResponse.json(
        {
          success: false,
          error: "Name, category, image URL, and description are required.",
        },
        { status: 400 }
      );
    }

    const slugBase = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);
    const id = String(body?.id || `${slugBase}-${Date.now().toString().slice(-5)}`).trim();

    const maxSortDoc = await ProductModel.findOne()
      .sort({ sortOrder: -1 })
      .select("sortOrder")
      .lean();
    const sortOrder = (maxSortDoc?.sortOrder || 0) + 1;

    const images =
      Array.isArray(body?.images) && body.images.length ? body.images : [image];

    const created = await ProductModel.create({
      id,
      category,
      name,
      image,
      images,
      description,
      longDescription: String(body?.longDescription || description).trim(),
      price: String(body?.price || "").trim(),
      specs: body?.specs && typeof body.specs === "object" ? body.specs : {},
      industries: Array.isArray(body?.industries) ? body.industries : [],
      badge: String(body?.badge || "").trim(),
      badgeColor: String(body?.badgeColor || "var(--navy)").trim(),
      features: Array.isArray(body?.features) ? body.features : [],
      isActive: body?.isActive !== false,
      sortOrder,
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${created.id}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/sitemap-html");

    return NextResponse.json(
      { success: true, product: { ...created.toObject(), _id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Create failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
