import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { BlogPostModel } from "@/lib/db/models/BlogPost";
import { getAdminSession, requireAdminApi } from "@/lib/auth";
import { estimateReadTime, slugifyBlogTitle } from "@/lib/blogs";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await connectDB();
    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const doc = isObjectId
      ? await BlogPostModel.findById(id).lean()
      : await BlogPostModel.findOne({ slug: id.toLowerCase() }).lean();

    if (!doc) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    if (!doc.published) {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
    }

    return NextResponse.json({ blog: { ...doc, _id: String(doc._id) } });
  } catch (err) {
    console.error("[GET /api/blogs/[id]] error:", err);
    return NextResponse.json({ error: "Failed to load article." }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  try {
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
    }

    const body = await req.json();
    const patch: Record<string, unknown> = {};

    if (typeof body.title === "string") {
      if (body.title.length > 200) {
        return NextResponse.json({ error: "Title too long (max 200 characters)." }, { status: 400 });
      }
      patch.title = body.title.trim();
    }
    if (typeof body.excerpt === "string") {
      if (body.excerpt.length > 500) {
        return NextResponse.json({ error: "Excerpt too long (max 500 characters)." }, { status: 400 });
      }
      patch.excerpt = body.excerpt.trim();
    }
    if (typeof body.content === "string") {
      if (body.content.length > 50000) {
        return NextResponse.json({ error: "Content too long (max 50,000 characters)." }, { status: 400 });
      }
      patch.content = body.content.trim();
      if (!body.readTime) patch.readTime = estimateReadTime(body.content);
    }
    if (typeof body.category === "string") patch.category = body.category.trim() || "Buyer Guide";
    if (typeof body.coverImage === "string") patch.coverImage = body.coverImage.trim();
    if (typeof body.author === "string") patch.author = body.author.trim() || "Rohit Kumawat";
    if (typeof body.readTime === "string" && body.readTime.trim()) {
      patch.readTime = body.readTime.trim();
    }
    if (typeof body.published === "boolean") patch.published = body.published;
    if (typeof body.slug === "string" && body.slug.trim()) {
      patch.slug = slugifyBlogTitle(body.slug);
    }

    await connectDB();

    if (typeof patch.slug === "string") {
      const conflict = await BlogPostModel.findOne({
        slug: patch.slug,
        _id: { $ne: id },
      }).lean();
      if (conflict) {
        return NextResponse.json(
          { error: "Another article already uses this slug." },
          { status: 409 }
        );
      }
    }

    const updated = await BlogPostModel.findByIdAndUpdate(id, patch, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    return NextResponse.json({ blog: { ...updated, _id: String(updated._id) } });
  } catch (err) {
    console.error("[PATCH /api/blogs/[id]] error:", err);
    return NextResponse.json({ error: "Failed to update article." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  try {
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = await BlogPostModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("[DELETE /api/blogs/[id]] error:", err);
    return NextResponse.json({ error: "Failed to delete article." }, { status: 500 });
  }
}
