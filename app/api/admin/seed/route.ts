import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { seedDefaultsToMongo } from "@/lib/seed";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    let force = false;
    try {
      const body = await req.json();
      force = Boolean(body?.force);
    } catch {
      force = false;
    }

    const result = await seedDefaultsToMongo({ force });
    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.reason || "Database not connected" },
        { status: 503 }
      );
    }

    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Seed error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
