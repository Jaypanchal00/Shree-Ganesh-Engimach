import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";
import { ProductModel } from "@/models/Product";
import { GalleryItemModel } from "@/models/GalleryItem";
import { products as DEFAULT_PRODUCTS } from "@/constants/products";
import { DEFAULT_GALLERY_ITEMS } from "@/lib/gallery-defaults";

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const SETTINGS_TOPICS = [
  {
    id: "health-mongo",
    title: "MongoDB Atlas Database",
    subtitle: "System Health · Live Database Connection",
    href: "/admin/settings?q=MongoDB",
  },
  {
    id: "health-uploads",
    title: "Image & Photo Uploads",
    subtitle: "System Health · Direct MongoDB Media Storage",
    href: "/admin/settings?q=Uploads",
  },
  {
    id: "health-gmail",
    title: "Gmail Inquiry Notifications",
    subtitle: "System Health · Email Alerts",
    href: "/admin/settings?q=Gmail",
  },
  {
    id: "setting-whatsapp",
    title: "WhatsApp Direct Number",
    subtitle: "Website Settings · +91 97253 97262",
    href: "/admin/settings?q=WhatsApp",
  },
  {
    id: "setting-profile",
    title: "Registered Business Profile & GSTIN",
    subtitle: "Website Settings · Shree Ganesh Engimach",
    href: "/admin/settings?q=GSTIN",
  },
  {
    id: "tool-sync",
    title: "Sync Default Catalog to MongoDB",
    subtitle: "Maintenance Tools · Catalog Sync",
    href: "/admin/settings?q=Sync",
  },
];

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  const dbConfigured = isDatabaseConfigured();

  let newInquiriesCount = 0;

  if (!q) {
    if (dbConfigured) {
      try {
        const conn = await connectDB();
        if (conn) {
          newInquiriesCount = await Inquiry.countDocuments({ status: "New" });
        }
      } catch {
        // ignore count error
      }
    }
    return NextResponse.json({
      success: true,
      query: "",
      newInquiriesCount,
      inquiries: [],
      products: [],
      gallery: [],
      settings: SETTINGS_TOPICS.slice(0, 4),
    });
  }

  const qLower = q.toLowerCase();
  const matchedSettings = SETTINGS_TOPICS.filter(
    (s) =>
      s.title.toLowerCase().includes(qLower) ||
      s.subtitle.toLowerCase().includes(qLower)
  );

  if (dbConfigured) {
    try {
      const conn = await connectDB();
      if (conn) {
        const regex = new RegExp(escapeRegex(q), "i");
        const [newCount, inquiries, products, gallery] = await Promise.all([
          Inquiry.countDocuments({ status: "New" }),
          Inquiry.find({
            $or: [
              { name: regex },
              { phone: regex },
              { email: regex },
              { company: regex },
              { product: regex },
              { status: regex },
            ],
          })
            .sort({ createdAt: -1 })
            .limit(5)
            .lean(),
          ProductModel.find({
            isActive: true,
            $or: [
              { name: regex },
              { category: regex },
              { badge: regex },
              { description: regex },
            ],
          })
            .sort({ sortOrder: 1 })
            .limit(6)
            .select("id name category image price")
            .lean(),
          GalleryItemModel.find({
            isActive: true,
            $or: [{ title: regex }, { category: regex }, { alt: regex }],
          })
            .sort({ sortOrder: 1 })
            .limit(5)
            .select("id title category src")
            .lean(),
        ]);

        return NextResponse.json({
          success: true,
          query: q,
          newInquiriesCount: newCount,
          inquiries: inquiries.map((inq) => ({
            id: String(inq._id),
            name: inq.name,
            phone: inq.phone,
            product: inq.product,
            status: inq.status,
            href: `/admin/inquiries?q=${encodeURIComponent(inq.name || q)}`,
          })),
          products: products.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.category,
            image: p.image,
            price: p.price || "",
            href: `/admin/products?q=${encodeURIComponent(p.name)}`,
          })),
          gallery: gallery.map((g) => ({
            id: g.id,
            title: g.title,
            category: g.category,
            src: g.src,
            href: `/admin/gallery?q=${encodeURIComponent(g.title)}`,
          })),
          settings: matchedSettings,
        });
      }
    } catch {
      // fall through to defaults
    }
  }

  const fallbackProducts = DEFAULT_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(qLower) ||
      p.category.toLowerCase().includes(qLower) ||
      p.description.toLowerCase().includes(qLower)
  )
    .slice(0, 6)
    .map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      image: p.image,
      price: p.price || "",
      href: `/admin/products?q=${encodeURIComponent(p.name)}`,
    }));

  const fallbackGallery = DEFAULT_GALLERY_ITEMS.filter(
    (g) =>
      g.title.toLowerCase().includes(qLower) ||
      g.category.toLowerCase().includes(qLower) ||
      g.alt.toLowerCase().includes(qLower)
  )
    .slice(0, 5)
    .map((g) => ({
      id: g.id,
      title: g.title,
      category: g.category,
      src: g.src,
      href: `/admin/gallery?q=${encodeURIComponent(g.title)}`,
    }));

  return NextResponse.json({
    success: true,
    query: q,
    newInquiriesCount: 0,
    inquiries: [],
    products: fallbackProducts,
    gallery: fallbackGallery,
    settings: matchedSettings,
  });
}
