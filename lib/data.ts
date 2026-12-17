import { products as DEFAULT_PRODUCTS, type Product } from "@/constants/products";
import {
  DEFAULT_GALLERY_ITEMS,
  type GalleryItemRecord,
} from "@/lib/gallery-defaults";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";
import { GalleryItemModel } from "@/models/GalleryItem";
import { seedDefaultsToMongo } from "@/lib/seed";

export type { Product, GalleryItemRecord };

export async function getPublicProducts(): Promise<Product[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_PRODUCTS;
  }

  try {
    const conn = await connectDB();
    if (!conn) return DEFAULT_PRODUCTS;

    await seedDefaultsToMongo();
    const docs = await ProductModel.find({ isActive: true })
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();

    if (!docs.length) return DEFAULT_PRODUCTS;

    return docs.map((d) => ({
      id: d.id,
      category: d.category,
      name: d.name,
      image: d.image,
      images: Array.isArray(d.images) && d.images.length ? d.images : [d.image],
      description: d.description,
      longDescription: d.longDescription || d.description,
      price: d.price || undefined,
      specs: (d.specs as Record<string, string>) || {},
      industries: Array.isArray(d.industries) ? d.industries : [],
      badge: d.badge || "",
      badgeColor: d.badgeColor || "var(--navy)",
      features: Array.isArray(d.features) ? d.features : [],
    }));
  } catch (err) {
    console.error("getPublicProducts DB fallback:", err);
    return DEFAULT_PRODUCTS;
  }
}

export async function getPublicProductById(id: string): Promise<Product | null> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_PRODUCTS.find((p) => p.id === id) || null;
  }

  try {
    const conn = await connectDB();
    if (!conn) return DEFAULT_PRODUCTS.find((p) => p.id === id) || null;

    await seedDefaultsToMongo();
    const d = await ProductModel.findOne({ id, isActive: true }).lean();
    if (!d) {
      return DEFAULT_PRODUCTS.find((p) => p.id === id) || null;
    }

    return {
      id: d.id,
      category: d.category,
      name: d.name,
      image: d.image,
      images: Array.isArray(d.images) && d.images.length ? d.images : [d.image],
      description: d.description,
      longDescription: d.longDescription || d.description,
      price: d.price || undefined,
      specs: (d.specs as Record<string, string>) || {},
      industries: Array.isArray(d.industries) ? d.industries : [],
      badge: d.badge || "",
      badgeColor: d.badgeColor || "var(--navy)",
      features: Array.isArray(d.features) ? d.features : [],
    };
  } catch (err) {
    console.error("getPublicProductById DB fallback:", err);
    return DEFAULT_PRODUCTS.find((p) => p.id === id) || null;
  }
}

export async function getPublicGalleryItems(): Promise<GalleryItemRecord[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_GALLERY_ITEMS;
  }

  try {
    const conn = await connectDB();
    if (!conn) return DEFAULT_GALLERY_ITEMS;

    await seedDefaultsToMongo();
    const docs = await GalleryItemModel.find({ isActive: true })
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();

    if (!docs.length) return DEFAULT_GALLERY_ITEMS;

    return docs.map((d) => ({
      id: d.id,
      src: d.src,
      alt: d.alt,
      category: d.category,
      title: d.title,
      isActive: d.isActive,
      sortOrder: d.sortOrder,
    }));
  } catch (err) {
    console.error("getPublicGalleryItems DB fallback:", err);
    return DEFAULT_GALLERY_ITEMS;
  }
}
