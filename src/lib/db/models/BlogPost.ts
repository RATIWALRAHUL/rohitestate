import mongoose, { Schema, type Model } from "mongoose";

export interface IBlogPost {
  _id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  readTime: string;
  author: string;
  published: boolean;
  publishedAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: { type: String, default: "Buyer Guide", trim: true },
    coverImage: { type: String, default: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/panvel-gated-township.webp?tr=f-webp,q-82" },
    readTime: { type: String, default: "4 min read" },
    author: { type: String, default: "Rohit Kumawat", trim: true },
    published: { type: Boolean, default: true },
    publishedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true }
);

BlogPostSchema.index({ published: 1, publishedAt: -1, createdAt: -1 });

export const BlogPostModel: Model<IBlogPost> =
  mongoose.models.BlogPost || mongoose.model<IBlogPost>("BlogPost", BlogPostSchema);
