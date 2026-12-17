import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { MediaModel } from "@/models/Media";

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB safety guard for serverless payloads

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "sge-machinery");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: "No image file provided." },
        { status: 400 }
      );
    }

    const contentType = file.type || "image/jpeg";
    if (!contentType.startsWith("image/")) {
      return NextResponse.json(
        { success: false, error: "Only image files are allowed." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    if (bytes.byteLength > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Image is too large (max 4 MB). Please pick a smaller photo.",
        },
        { status: 413 }
      );
    }

    const buffer = Buffer.from(bytes);

    // 1. Prefer Cloudinary if explicitly configured
    if (isCloudinaryConfigured()) {
      const base64 = buffer.toString("base64");
      const dataUri = `data:${contentType};base64,${base64}`;
      const cloudinary = getCloudinary();
      const uploaded = await cloudinary.uploader.upload(dataUri, {
        folder,
        resource_type: "image",
      });

      return NextResponse.json({
        success: true,
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        storage: "cloudinary",
      });
    }

    // 2. Built-in MongoDB Media Storage (zero extra account needed!)
    if (isDatabaseConfigured()) {
      const conn = await connectDB();
      if (!conn) {
        return NextResponse.json(
          { success: false, error: "Database connection unavailable." },
          { status: 503 }
        );
      }

      const saved = await MediaModel.create({
        filename: file.name || `upload-${Date.now()}.jpg`,
        contentType,
        data: buffer,
        size: buffer.byteLength,
        folder,
      });

      return NextResponse.json({
        success: true,
        url: `/api/media/${String(saved._id)}`,
        id: String(saved._id),
        storage: "mongodb",
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: "Neither MongoDB nor Cloudinary is configured yet.",
      },
      { status: 503 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
