import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPostModel } from "@/lib/db/models/BlogPost";
import { getAdminSession, requireAdminApi } from "@/lib/auth";
import { estimateReadTime, slugifyBlogTitle } from "@/lib/blogs";

function isDbConfigured() {
  const uri = process.env.MONGODB_URI ?? "";
  return Boolean(uri) && !uri.includes("<db_password>");
}

export async function GET(req: Request) {
  try {
    if (!isDbConfigured()) {
      return NextResponse.json({ configured: false, blogs: [] });
    }

    const url = new URL(req.url);
    const wantsAll = url.searchParams.get("all") === "1";

    if (wantsAll) {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
      }
    }

    await connectDB();
    const query = wantsAll ? {} : { published: true };
    const findQuery = BlogPostModel.find(query).sort({ publishedAt: -1, createdAt: -1 });
    if (!wantsAll) {
      findQuery.select("-content");
    }
    const docs = await findQuery.limit(200).lean();

    return NextResponse.json(
      {
        configured: true,
        blogs: docs.map((d) => ({ ...d, _id: String(d._id) })),
      },
      {
        headers: {
          "Cache-Control": wantsAll
            ? "private, no-store"
            : "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (err) {
    console.error("[GET /api/blogs] error:", err);
    return NextResponse.json({ error: "Failed to load blog posts." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  try {
    if (!isDbConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured in .env.local." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const title = String(body?.title ?? "").trim();
    const excerpt = String(body?.excerpt ?? "").trim();
    const content = String(body?.content ?? "").trim();
    const category = String(body?.category ?? "Buyer Guide").trim() || "Buyer Guide";
    const coverImage =
      String(body?.coverImage ?? "").trim() || "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/panvel-gated-township.webp?tr=f-webp,q-82";
    const author = String(body?.author ?? "Rohit Kumawat").trim() || "Rohit Kumawat";
    const published = body?.published !== false;
    const rawSlug = slugifyBlogTitle(String(body?.slug ?? title));

    if (!title || title.length > 200) {
      return NextResponse.json({ error: "Article title is required (max 200 characters)." }, { status: 400 });
    }
    if (!excerpt || excerpt.length > 500) {
      return NextResponse.json({ error: "Short summary / excerpt is required (max 500 characters)." }, { status: 400 });
    }
    if (!content || content.length > 50000) {
      return NextResponse.json({ error: "Article content is required (max 50,000 characters)." }, { status: 400 });
    }
    if (!rawSlug) {
      return NextResponse.json({ error: "A valid URL slug is required." }, { status: 400 });
    }

    await connectDB();

    const existing = await BlogPostModel.findOne({ slug: rawSlug }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "Another article already uses this slug. Choose a unique slug." },
        { status: 409 }
      );
    }

    const created = await BlogPostModel.create({
      title,
      slug: rawSlug,
      excerpt,
      content,
      category,
      coverImage,
      author,
      readTime: String(body?.readTime ?? "").trim() || estimateReadTime(content),
      published,
      publishedAt: body?.publishedAt ? new Date(body.publishedAt) : new Date(),
    });

    return NextResponse.json(
      { created: true, blog: { ...created.toObject(), _id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/blogs] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create article." },
      { status: 500 }
    );
  }
}
