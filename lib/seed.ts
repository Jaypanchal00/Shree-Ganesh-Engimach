import { products as DEFAULT_PRODUCTS } from "@/constants/products";
import { DEFAULT_GALLERY_ITEMS } from "@/lib/gallery-defaults";
import { connectDB } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";
import { GalleryItemModel } from "@/models/GalleryItem";

export async function seedDefaultsToMongo(options?: { force?: boolean }) {
  const conn = await connectDB();
  if (!conn) {
    return { ok: false, reason: "MONGODB_URI not configured", productsSeeded: 0, gallerySeeded: 0 };
  }

  let productsSeeded = 0;
  let gallerySeeded = 0;

  const existingProductsCount = await ProductModel.countDocuments();
  if (existingProductsCount === 0 || options?.force) {
    const ops = DEFAULT_PRODUCTS.map((p, idx) => ({
      updateOne: {
        filter: { id: p.id },
        update: {
          $setOnInsert: {
            id: p.id,
            category: p.category,
            name: p.name,
            image: p.image,
            images: p.images || [p.image],
            description: p.description,
            longDescription: p.longDescription || p.description,
            price: p.price || "",
            specs: p.specs || {},
            industries: p.industries || [],
            badge: p.badge || "",
            badgeColor: p.badgeColor || "var(--navy)",
            features: p.features || [],
            isActive: true,
            sortOrder: idx + 1,
          },
        },
        upsert: true,
      },
    }));
    const res = await ProductModel.bulkWrite(ops);
    productsSeeded = res.upsertedCount;
  }

  const existingGalleryCount = await GalleryItemModel.countDocuments();
  if (existingGalleryCount === 0 || options?.force) {
    const ops = DEFAULT_GALLERY_ITEMS.map((g, idx) => ({
      updateOne: {
        filter: { id: g.id },
        update: {
          $setOnInsert: {
            id: g.id,
            src: g.src,
            alt: g.alt,
            category: g.category,
            title: g.title,
            isActive: true,
            sortOrder: idx + 1,
          },
        },
        upsert: true,
      },
    }));
    const res = await GalleryItemModel.bulkWrite(ops);
    gallerySeeded = res.upsertedCount;
  }

  return { ok: true, productsSeeded, gallerySeeded };
}
