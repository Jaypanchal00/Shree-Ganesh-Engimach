import mongoose, { Schema, Model } from "mongoose";

export interface IProduct {
  id: string;
  category: string;
  name: string;
  image: string;
  images: string[];
  description: string;
  longDescription: string;
  price: string;
  specs: Record<string, string>;
  industries: string[];
  badge: string;
  badgeColor: string;
  features: string[];
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    id: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    images: { type: [String], default: [] },
    description: { type: String, required: true },
    longDescription: { type: String, default: "" },
    price: { type: String, default: "" },
    specs: { type: Schema.Types.Mixed, default: {} },
    industries: { type: [String], default: [] },
    badge: { type: String, default: "" },
    badgeColor: { type: String, default: "var(--navy)" },
    features: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProductSchema.index({ category: 1, sortOrder: 1 });
ProductSchema.index({ isActive: 1 });

export const ProductModel: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
