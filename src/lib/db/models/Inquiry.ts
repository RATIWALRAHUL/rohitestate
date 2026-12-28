import mongoose, { Schema, type Model } from "mongoose";

export const INQUIRY_STATUSES = [
  "new",
  "contacted",
  "visit-scheduled",
  "closed",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export interface IInquiry {
  name: string;
  phone: string;
  node?: string;
  project?: string;
  visitDate?: string;
  message?: string;
  status: InquiryStatus;
  adminNotes?: string;
  source: string;
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    node: { type: String, trim: true, maxlength: 60 },
    project: { type: String, trim: true, maxlength: 160 },
    visitDate: { type: String, trim: true, maxlength: 30 },
    message: { type: String, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: INQUIRY_STATUSES,
      default: "new",
    },
    adminNotes: { type: String, trim: true, maxlength: 2000, default: "" },
    source: { type: String, default: "contact-page" },
  },
  { timestamps: true }
);

InquirySchema.index({ createdAt: -1 });
InquirySchema.index({ status: 1, createdAt: -1 });

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
