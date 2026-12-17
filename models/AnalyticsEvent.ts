import mongoose, { Schema, Model } from "mongoose";

export type AnalyticsEventType =
  | "product_view"
  | "inquiry_submit"
  | "brochure_download";

export interface IAnalyticsEvent {
  eventType: AnalyticsEventType;
  productId: string;
  productName: string;
  category: string;
  createdAt: Date;
}

const AnalyticsEventSchema = new Schema<IAnalyticsEvent>(
  {
    eventType: {
      type: String,
      enum: ["product_view", "inquiry_submit", "brochure_download"],
      required: true,
    },
    productId: { type: String, default: "" },
    productName: { type: String, default: "" },
    category: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

AnalyticsEventSchema.index({ eventType: 1, createdAt: -1 });
AnalyticsEventSchema.index({ productId: 1 });

export const AnalyticsEvent: Model<IAnalyticsEvent> =
  mongoose.models.AnalyticsEvent ||
  mongoose.model<IAnalyticsEvent>("AnalyticsEvent", AnalyticsEventSchema);
