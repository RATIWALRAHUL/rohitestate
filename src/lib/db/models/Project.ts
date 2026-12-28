import mongoose, { Schema, type Model } from "mongoose";

export interface IProject {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  theme: string;
  rera_number: string;
  approvals: string;
  land_area: string;
  location: string;
  units: string;
  plot_sizes: string;
  roads: string;
  description: string;
  highlights: string[];
  amenities: string[];
  connectivity: string[];
  source_url?: string;
  pdfs: string[];
  heroWord: string;
  heroImage: string;
  overviewImage?: string;
  layoutImage?: string;
  qrImage?: string;
  gallery: string[];
  featured: boolean;
  isPublished: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, default: "", trim: true },
    status: { type: String, default: "Ongoing", trim: true },
    theme: { type: String, default: "", trim: true },
    rera_number: { type: String, default: "", trim: true },
    approvals: { type: String, default: "", trim: true },
    land_area: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    units: { type: String, default: "", trim: true },
    plot_sizes: { type: String, default: "", trim: true },
    roads: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
    highlights: { type: [String], default: [] },
    amenities: { type: [String], default: [] },
    connectivity: { type: [String], default: [] },
    source_url: { type: String, default: "" },
    pdfs: { type: [String], default: [] },
    heroWord: { type: String, default: "", trim: true },
    heroImage: { type: String, default: "" },
    overviewImage: { type: String, default: "" },
    layoutImage: { type: String, default: "" },
    qrImage: { type: String, default: "" },
    gallery: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProjectSchema.index({ isPublished: 1, order: 1, createdAt: -1 });
ProjectSchema.index({ featured: 1, isPublished: 1, order: 1 });

export const ProjectModel: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);
