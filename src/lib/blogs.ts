import { cache } from "react";
import { connectDB } from "@/lib/db/connect";
import { BlogPostModel } from "@/lib/db/models/BlogPost";

export interface PublicBlogPost {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  readTime: string;
  author: string;
  published: boolean;
  publishedAt: string;
}

function isDbConfigured() {
  const uri = process.env.MONGODB_URI ?? "";
  return Boolean(uri) && !uri.includes("<db_password>");
}

function serialize(doc: Record<string, unknown>): PublicBlogPost {
  return {
    _id: String(doc._id),
    slug: String(doc.slug ?? ""),
    title: String(doc.title ?? ""),
    excerpt: String(doc.excerpt ?? ""),
    content: String(doc.content ?? ""),
    category: String(doc.category ?? "Buyer Guide"),
    coverImage: String(doc.coverImage ?? "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/panvel-gated-township.webp?tr=f-webp,q-82"),
    readTime: String(doc.readTime ?? "4 min read"),
    author: String(doc.author ?? "Rohit Kumawat"),
    published: Boolean(doc.published),
    publishedAt: doc.publishedAt
      ? new Date(doc.publishedAt as string | Date).toISOString()
      : new Date().toISOString(),
  };
}

export const getPublishedBlogs = cache(async (): Promise<PublicBlogPost[]> => {
  if (!isDbConfigured()) return [];
  try {
    await connectDB();
    const docs = await BlogPostModel.find({ published: true })
      .select("-content")
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(100)
      .lean();
    return docs.map((d) => serialize(d as unknown as Record<string, unknown>));
  } catch (err) {
    console.error("[getPublishedBlogs] error:", err);
    return [];
  }
});

export const getPublishedBlogBySlug = cache(async (slug: string): Promise<PublicBlogPost | null> => {
  if (!isDbConfigured()) return null;
  try {
    await connectDB();
    const doc = await BlogPostModel.findOne({ slug: slug.toLowerCase(), published: true }).lean();
    if (!doc) return null;
    return serialize(doc as unknown as Record<string, unknown>);
  } catch (err) {
    console.error("[getPublishedBlogBySlug] error:", err);
    return null;
  }
});

export const getRelatedBlogs = cache(async (currentSlug: string, limit = 3): Promise<PublicBlogPost[]> => {
  if (!isDbConfigured()) return [];
  try {
    await connectDB();
    const docs = await BlogPostModel.find({
      published: true,
      slug: { $ne: currentSlug.toLowerCase() },
    })
      .select("-content")
      .sort({ publishedAt: -1 })
      .limit(limit)
      .lean();
    return docs.map((d) => serialize(d as unknown as Record<string, unknown>));
  } catch (err) {
    console.error("[getRelatedBlogs] error:", err);
    return [];
  }
});

export function slugifyBlogTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}
