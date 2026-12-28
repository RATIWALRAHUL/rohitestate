import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Inquiry, INQUIRY_STATUSES } from "@/lib/db/models/Inquiry";
import { requireAdminApi } from "@/lib/auth";
import { notifyLeadOnWhatsApp } from "@/lib/whatsapp";
import { validateInquiry } from "@/lib/validateInquiry";
import { isRateLimited } from "@/lib/rateLimit";

function isDbConfigured() {
  const uri = process.env.MONGODB_URI ?? "";
  return Boolean(uri) && !uri.includes("<db_password>");
}

export async function GET(req: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    if (!isDbConfigured()) {
      return NextResponse.json(
        {
          configured: false,
          inquiries: [],
          error: "Replace <db_password> in .env.local with your real MongoDB Atlas password.",
        },
        { status: 503 }
      );
    }

    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status")?.trim();
    const q = searchParams.get("q")?.trim();

    const filter: Record<string, unknown> = {};
    if (status && status !== "all" && (INQUIRY_STATUSES as readonly string[]).includes(status)) {
      filter.status = status;
    }
    if (q) {
      const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ name: rx }, { phone: rx }, { project: rx }, { node: rx }, { message: rx }];
    }

    const inquiries = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();
    return NextResponse.json(
      {
        configured: true,
        count: inquiries.length,
        inquiries: inquiries.map((d) => ({
          ...d,
          _id: String(d._id),
        })),
      },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[GET /api/inquiries] error:", err);
    return NextResponse.json(
      { configured: true, inquiries: [], error: "Failed to load inquiries from MongoDB." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (isRateLimited(`inquiry:${ip}`)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot: real visitors never see or fill this field. Bots that do get a
    // fake success so they don't learn it was a trap.
    if (String(body?.company ?? "").trim()) {
      return NextResponse.json({ saved: true }, { status: 201 });
    }

    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const validationError = validateInquiry({
      name,
      phone,
      visitDate: body?.visitDate ? String(body.visitDate) : undefined,
      message: body?.message ? String(body.message) : undefined,
    });
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    if (!isDbConfigured()) {
      return NextResponse.json(
        {
          saved: false,
          warning: "Replace <db_password> in .env.local with your real MongoDB Atlas password.",
        },
        { status: 503 }
      );
    }

    await connectDB();
    const doc = await Inquiry.create({
      name,
      phone,
      node: body?.node ? String(body.node).trim() : undefined,
      project: body?.project ? String(body.project).trim() : undefined,
      visitDate: body?.visitDate ? String(body.visitDate).trim() : undefined,
      message: body?.message ? String(body.message).trim() : undefined,
      status: "new",
      source: body?.source ? String(body.source).trim() : "contact-page",
    });

    // Fire both Rohit alert + User confirmation via Meta WhatsApp Cloud API.
    // Not awaited: the inquiry is already saved, so don't make the caller wait
    // on an external API call before getting their success response.
    notifyLeadOnWhatsApp({
      name,
      phone,
      node: doc.node,
      project: doc.project,
      visitDate: doc.visitDate,
      message: doc.message,
    }).catch((err) => console.error("[POST /api/inquiries] whatsapp notify failed:", err));

    return NextResponse.json(
      { saved: true, id: String(doc._id), inquiry: doc },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] error:", err);
    return NextResponse.json(
      { saved: false, error: "Could not save inquiry right now." },
      { status: 500 }
    );
  }
}
