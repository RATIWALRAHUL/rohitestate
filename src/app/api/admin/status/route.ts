import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Inquiry } from "@/lib/db/models/Inquiry";
import { ProjectModel } from "@/lib/db/models/Project";
import { isImageKitConfigured } from "@/lib/imagekit";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  const uri = process.env.MONGODB_URI ?? "";
  const dbConfigured = Boolean(uri) && !uri.includes("<db_password>");
  const imageKitConfigured = isImageKitConfigured();

  if (!dbConfigured) {
    return NextResponse.json({
      dbConfigured: false,
      dbConnected: false,
      imageKitConfigured,
      projectsCount: 0,
      leadsCount: 0,
      newLeadsCount: 0,
      warning: "Replace <db_password> in .env.local with your real MongoDB Atlas password.",
    });
  }

  try {
    await connectDB();
    const [projectsCount, leadsCount, newLeadsCount] = await Promise.all([
      ProjectModel.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "new" }),
    ]);

    return NextResponse.json({
      dbConfigured: true,
      dbConnected: true,
      imageKitConfigured,
      projectsCount,
      leadsCount,
      newLeadsCount,
    });
  } catch (err) {
    return NextResponse.json({
      dbConfigured: true,
      dbConnected: false,
      imageKitConfigured,
      projectsCount: 0,
      leadsCount: 0,
      newLeadsCount: 0,
      error: err instanceof Error ? err.message : "Connection failed",
    });
  }
}
