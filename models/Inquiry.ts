import mongoose, { Schema, Model } from "mongoose";

export type InquiryStatus = "New" | "Called" | "Quoted" | "Won" | "Closed";
export type InquirySource = "quick-enquiry" | "contact-page" | "product-page";

export interface IInquiry {
  name: string;
  phone: string;
  email: string;
  company: string;
  product: string;
  message: string;
  source: InquirySource;
  status: InquiryStatus;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    company: { type: String, default: "", trim: true },
    product: { type: String, default: "General Inquiry", trim: true },
    message: { type: String, default: "", trim: true },
    source: {
      type: String,
      enum: ["quick-enquiry", "contact-page", "product-page"],
      default: "contact-page",
    },
    status: {
      type: String,
      enum: ["New", "Called", "Quoted", "Won", "Closed"],
      default: "New",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

InquirySchema.index({ createdAt: -1 });
InquirySchema.index({ status: 1 });

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
