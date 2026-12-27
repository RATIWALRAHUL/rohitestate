import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Inquiry, INQUIRY_STATUSES } from "@/lib/db/models/Inquiry";
import { requireAdminApi } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
    }
    await connectDB();
    const doc = await Inquiry.findById(id).lean();
    if (!doc) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ inquiry: { ...doc, _id: String(doc._id) } });
  } catch (err) {
    console.error("[GET /api/inquiries/[id]] error:", err);
    return NextResponse.json({ error: "Failed to fetch inquiry." }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
    }
    const body = await req.json();
    const update: Record<string, unknown> = {};

    if (typeof body?.status === "string") {
      if (!(INQUIRY_STATUSES as readonly string[]).includes(body.status)) {
        return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
      }
      update.status = body.status;
    }
    if (typeof body?.adminNotes === "string") {
      update.adminNotes = body.adminNotes.trim().slice(0, 2000);
    }
    if (typeof body?.visitDate === "string") {
      update.visitDate = body.visitDate.trim().slice(0, 30);
    }
    if (typeof body?.project === "string") {
      update.project = body.project.trim().slice(0, 160);
    }
    if (typeof body?.node === "string") {
      update.node = body.node.trim().slice(0, 60);
    }

    await connectDB();
    const doc = await Inquiry.findByIdAndUpdate(id, { $set: update }, { new: true }).lean();
    if (!doc) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ updated: true, inquiry: { ...doc, _id: String(doc._id) } });
  } catch (err) {
    console.error("[PATCH /api/inquiries/[id]] error:", err);
    return NextResponse.json({ error: "Failed to update inquiry." }, { status: 500 });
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
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
    }
    await connectDB();
    const deleted = await Inquiry.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error("[DELETE /api/inquiries/[id]] error:", err);
    return NextResponse.json({ error: "Failed to delete inquiry." }, { status: 500 });
  }
}
