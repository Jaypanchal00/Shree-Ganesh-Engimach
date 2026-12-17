import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { MediaModel } from "@/models/Media";

export async function GET(
  _req: Request,
  props: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await props.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid media ID" }, { status: 404 });
    }

    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const doc = await MediaModel.findById(id).lean();
    if (!doc || !doc.data) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    const body = Buffer.isBuffer(doc.data)
      ? doc.data
      : Buffer.from((doc.data as { buffer?: ArrayBuffer }).buffer || doc.data);

    return new NextResponse(new Uint8Array(body), {
      status: 200,
      headers: {
        "Content-Type": doc.contentType || "image/jpeg",
        "Content-Length": String(body.length),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("Serve media error:", err);
    return NextResponse.json({ error: "Failed to load media" }, { status: 500 });
  }
}
