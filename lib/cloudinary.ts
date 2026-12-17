import { v2 as cloudinary } from "cloudinary";

export function isCloudinaryConfigured(): boolean {
  const name = process.env.CLOUDINARY_CLOUD_NAME?.trim() || "";
  const key = process.env.CLOUDINARY_API_KEY?.trim() || "";
  const secret = process.env.CLOUDINARY_API_SECRET?.trim() || "";
  if (!name || !key || !secret) return false;
  if (
    name.includes("REPLACE_WITH_") ||
    key.includes("REPLACE_WITH_") ||
    secret.includes("REPLACE_WITH_")
  ) {
    return false;
  }
  return true;
}

export function getCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

