import mongoose, { Schema, Model } from "mongoose";

export interface IMedia {
  filename: string;
  contentType: string;
  data: Buffer;
  size: number;
  folder: string;
  createdAt: Date;
}

const MediaSchema = new Schema<IMedia>(
  {
    filename: { type: String, required: true },
    contentType: { type: String, required: true },
    data: { type: Buffer, required: true },
    size: { type: Number, required: true },
    folder: { type: String, default: "sge-machinery" },
  },
  { timestamps: true }
);

export const MediaModel: Model<IMedia> =
  mongoose.models.Media || mongoose.model<IMedia>("Media", MediaSchema);
