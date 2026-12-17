import { NextResponse } from "next/server";
import { getPublicGalleryItems } from "@/lib/data";

export async function GET() {
  const items = await getPublicGalleryItems();
  return NextResponse.json({ success: true, count: items.length, items });
}
