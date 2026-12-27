import mongoose, { Schema, type Model } from "mongoose";

export interface ISiteSettings {
  key: string;
  businessName: string;
  founderName: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappUrl: string;
  email: string;
  address: string;
  addressShort: string;
  visitingHours: string;
  heroTitle: string;
  heroSubtitle: string;
  footerDisclaimer: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, default: "default", unique: true },
    businessName: { type: String, default: "PlotInNaviMumbai" },
    founderName: { type: String, default: "Rohit Kumawat" },
    phoneDisplay: { type: String, default: "+91 74248 45316" },
    phoneE164: { type: String, default: "+917424845316" },
    whatsappUrl: { type: String, default: "https://wa.me/917424845316" },
    email: { type: String, default: "" },
    address: {
      type: String,
      default:
        "2nd Floor, Centre Point, S.No. 34-A, Kolkhe, Mumbai-Pune Highway, Phalaspe Phata, Panvel, Raigad 410221",
    },
    addressShort: {
      type: String,
      default: "2nd Floor, Centre Point, Phalaspe Phata, Panvel, Raigad 410221",
    },
    visitingHours: {
      type: String,
      default: "Monday – Sunday · 9:30 AM to 7:00 PM (by appointment)",
    },
    heroTitle: {
      type: String,
      default: "Build your dream home on your own land in Navi Mumbai.",
    },
    heroSubtitle: {
      type: String,
      default:
        "Straight guidance across Ulwe, Kharghar, Panvel, Taloja and Dronagiri — with paperwork checked before we show you anything.",
    },
    footerDisclaimer: {
      type: String,
      default:
        "Prices, availability and approvals are subject to change. Informational guidance only.",
    },
    instagramUrl: { type: String, default: "" },
    youtubeUrl: { type: String, default: "" },
    facebookUrl: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
