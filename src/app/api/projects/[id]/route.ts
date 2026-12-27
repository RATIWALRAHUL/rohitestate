import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";
import { requireAdminApi } from "@/lib/auth";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();

    const filter = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id };
    const updated = await ProjectModel.findOneAndUpdate(
      filter,
      { $set: body },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({
      updated: true,
      project: { ...updated, _id: String(updated._id) },
    });
  } catch (err) {
    console.error("[PATCH /api/projects/[id]] error:", err);
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    const { id } = await params;
    await connectDB();

    const filter = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id };
    const deleted = await ProjectModel.findOneAndDelete(filter).lean();

    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error("[DELETE /api/projects/[id]] error:", err);
    return NextResponse.json({ error: "Failed to delete project." }, { status: 500 });
  }
}
