import mongoose, { Schema, Model } from "mongoose";

export interface IGalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  title: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    id: { type: String, required: true, unique: true, trim: true },
    src: { type: String, required: true, trim: true },
    alt: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

GalleryItemSchema.index({ category: 1, sortOrder: 1 });
GalleryItemSchema.index({ isActive: 1 });

export const GalleryItemModel: Model<IGalleryItem> =
  mongoose.models.GalleryItem ||
  mongoose.model<IGalleryItem>("GalleryItem", GalleryItemSchema);
