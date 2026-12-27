import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";
import { getAllProjects } from "@/lib/projects";
import { requireAdminApi } from "@/lib/auth";

function isDbConfigured() {
  const uri = process.env.MONGODB_URI ?? "";
  return Boolean(uri) && !uri.includes("<db_password>");
}

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    if (!isDbConfigured()) {
      return NextResponse.json({
        source: "local-json",
        configured: false,
        projects: getAllProjects(),
        warning: "Replace <db_password> in .env.local to manage projects in MongoDB.",
      });
    }

    await connectDB();
    const docs = await ProjectModel.find({}).sort({ order: 1, createdAt: -1 }).lean();
    if (docs.length === 0) {
      return NextResponse.json({
        source: "empty-db",
        configured: true,
        projects: [],
        warning: "Database is connected but empty. Click 'Seed 5 Projects' to import them.",
      });
    }

    return NextResponse.json({
      source: "mongodb",
      configured: true,
      projects: docs.map((d) => ({ ...d, _id: String(d._id) })),
    });
  } catch (err) {
    console.error("[GET /api/projects] error:", err);
    return NextResponse.json(
      { source: "error", configured: true, projects: [], error: "Failed to load projects." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    if (!isDbConfigured()) {
      return NextResponse.json(
        { error: "Replace <db_password> in .env.local first." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const rawSlug = String(body?.slug ?? name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!name || !rawSlug) {
      return NextResponse.json({ error: "Project name is required." }, { status: 400 });
    }

    await connectDB();
    const created = await ProjectModel.create({
      ...body,
      name,
      slug: rawSlug,
      heroWord:
        String(body?.heroWord ?? name.split(" ").pop() ?? "PLOT")
          .trim()
          .toUpperCase(),
    });

    return NextResponse.json(
      { created: true, project: { ...created.toObject(), _id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/projects] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create project." },
      { status: 500 }
    );
  }
}
