import { NextResponse } from "next/server";
import { getPublicProducts } from "@/lib/data";

export async function GET() {
  const items = await getPublicProducts();
  return NextResponse.json({ success: true, count: items.length, products: items });
}
