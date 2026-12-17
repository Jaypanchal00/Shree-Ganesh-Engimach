import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";

export async function POST(req: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ success: true, tracked: false });
  }

  try {
    const body = await req.json();
    const productId = String(body?.productId || "").trim();
    const productName = String(body?.productName || "").trim();
    const category = String(body?.category || "").trim();

    if (!productId) {
      return NextResponse.json({ success: false }, { status: 400 });
    }

    const conn = await connectDB();
    if (!conn) return NextResponse.json({ success: true, tracked: false });

    await AnalyticsEvent.create({
      eventType: "product_view",
      productId,
      productName,
      category,
    });

    return NextResponse.json({ success: true, tracked: true });
  } catch {
    return NextResponse.json({ success: true, tracked: false });
  }
}
