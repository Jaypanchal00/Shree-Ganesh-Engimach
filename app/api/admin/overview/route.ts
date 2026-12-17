import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { Inquiry } from "@/models/Inquiry";
import { ProductModel } from "@/models/Product";
import { GalleryItemModel } from "@/models/GalleryItem";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";
import { seedDefaultsToMongo } from "@/lib/seed";
import { products as DEFAULT_PRODUCTS } from "@/constants/products";
import { BASE_URL, COMPANY_INFO } from "@/lib/site";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const dbConfigured = isDatabaseConfigured();
  const cloudinaryConfigured = isCloudinaryConfigured();
  const emailConfigured = Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);

  const websiteSettings = {
    whatsappPhone: COMPANY_INFO.phone,
    whatsappPhoneRaw: COMPANY_INFO.phoneRaw,
    email: COMPANY_INFO.email,
    gstin: COMPANY_INFO.gstin,
    proprietor: COMPANY_INFO.proprietor,
    address: COMPANY_INFO.address,
    hours: COMPANY_INFO.hours,
    siteUrl: BASE_URL,
  };

  if (!dbConfigured) {
    return NextResponse.json({
      success: true,
      dbConnected: false,
      integrations: {
        dbConfigured,
        cloudinaryConfigured,
        emailConfigured,
      },
      websiteSettings,
      kpis: {
        totalInquiries: 0,
        newInquiries: 0,
        pendingFollowUps: 0,
        convertedLeads: 0,
        activeProducts: 0,
        galleryCount: 0,
        totalViews: 0,
      },
      topViewedProducts: [],
      recentInquiries: [],
    });
  }

  try {
    const conn = await connectDB();
    if (!conn) {
      throw new Error("Could not connect to MongoDB");
    }

    await seedDefaultsToMongo();

    const [
      totalInquiries,
      newInquiries,
      pendingFollowUps,
      convertedLeads,
      activeProducts,
      galleryCount,
      totalViews,
      topViewedRaw,
      recentInquiries,
    ] = await Promise.all([
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "New" }),
      Inquiry.countDocuments({ status: { $in: ["Called", "Quoted"] } }),
      Inquiry.countDocuments({ status: "Won" }),
      ProductModel.countDocuments({ isActive: true }),
      GalleryItemModel.countDocuments({ isActive: true }),
      AnalyticsEvent.countDocuments({ eventType: "product_view" }),
      AnalyticsEvent.aggregate([
        { $match: { eventType: "product_view", productId: { $ne: "" } } },
        {
          $group: {
            _id: "$productId",
            name: { $first: "$productName" },
            views: { $sum: 1 },
          },
        },
        { $sort: { views: -1 } },
        { $limit: 5 },
      ]),
      Inquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
    ]);

    const topIds = topViewedRaw.map((p) => String(p._id));
    const matchedProducts = topIds.length
      ? await ProductModel.find({ id: { $in: topIds } })
          .select("id name image")
          .lean()
      : [];

    const productMetaById = new Map<string, { name: string; image: string }>();
    for (const mp of matchedProducts) {
      productMetaById.set(mp.id, { name: mp.name, image: mp.image });
    }

    const topViewedProducts = topViewedRaw.map((p) => {
      const id = String(p._id);
      const dbMeta = productMetaById.get(id);
      const fallbackMeta = DEFAULT_PRODUCTS.find((dp) => dp.id === id);
      return {
        id,
        name: dbMeta?.name || fallbackMeta?.name || String(p.name || id),
        image: dbMeta?.image || fallbackMeta?.image || "/real-filling-machine.jpeg",
        views: Number(p.views || 0),
      };
    });

    return NextResponse.json({
      success: true,
      dbConnected: true,
      integrations: {
        dbConfigured,
        cloudinaryConfigured,
        emailConfigured,
      },
      websiteSettings,
      kpis: {
        totalInquiries,
        newInquiries,
        pendingFollowUps,
        convertedLeads,
        activeProducts,
        galleryCount,
        totalViews,
      },
      topViewedProducts,
      recentInquiries: recentInquiries.map((inq) => ({
        _id: String(inq._id),
        name: inq.name,
        phone: inq.phone,
        email: inq.email || "",
        company: inq.company || "",
        product: inq.product,
        message: inq.message || "",
        source: inq.source,
        status: inq.status,
        notes: inq.notes || "",
        createdAt: inq.createdAt,
      })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json(
      {
        success: false,
        dbConnected: false,
        error: message,
        integrations: {
          dbConfigured,
          cloudinaryConfigured,
          emailConfigured,
        },
        websiteSettings,
      },
      { status: 500 }
    );
  }
}
