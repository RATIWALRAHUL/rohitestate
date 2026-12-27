import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { SiteSettings } from "@/lib/db/models/SiteSettings";
import { requireAdminApi } from "@/lib/auth";

const DEFAULT_SETTINGS = {
  businessName: "PlotInNaviMumbai",
  founderName: "Rohit Kumawat",
  phoneDisplay: "+91 74248 45316",
  phoneE164: "+917424845316",
  whatsappUrl: "https://wa.me/917424845316",
  email: "",
  address:
    "2nd Floor, Centre Point, S.No. 34-A, Kolkhe, Mumbai-Pune Highway, Phalaspe Phata, Panvel, Raigad 410221",
  addressShort: "2nd Floor, Centre Point, Phalaspe Phata, Panvel, Raigad 410221",
  visitingHours: "Monday – Sunday · 9:30 AM to 7:00 PM (by appointment)",
  heroTitle: "Build your dream home on your own land in Navi Mumbai.",
  heroSubtitle:
    "Straight guidance across Ulwe, Kharghar, Panvel, Taloja and Dronagiri — with paperwork checked before we show you anything.",
  footerDisclaimer:
    "Prices, availability and approvals are subject to change. Informational guidance only.",
  instagramUrl: "",
  youtubeUrl: "",
  facebookUrl: "",
  linkedinUrl: "",
};

function isDbConfigured() {
  const uri = process.env.MONGODB_URI ?? "";
  return Boolean(uri) && !uri.includes("<db_password>");
}

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  if (!isDbConfigured()) {
    return NextResponse.json({
      configured: false,
      settings: DEFAULT_SETTINGS,
      warning: "Replace <db_password> in .env.local to save settings in MongoDB.",
    });
  }

  try {
    await connectDB();
    const doc = await SiteSettings.findOne({ key: "default" }).lean();
    return NextResponse.json({
      configured: true,
      settings: doc ? { ...DEFAULT_SETTINGS, ...doc } : DEFAULT_SETTINGS,
    });
  } catch (err) {
    console.error("[GET /api/settings] error:", err);
    return NextResponse.json(
      { configured: true, settings: DEFAULT_SETTINGS, error: "Could not load settings." },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Replace <db_password> in .env.local first." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    await connectDB();
    const updated = await SiteSettings.findOneAndUpdate(
      { key: "default" },
      { $set: { ...body, key: "default" } },
      { upsert: true, new: true }
    ).lean();
    return NextResponse.json({ saved: true, settings: updated });
  } catch (err) {
    console.error("[PUT /api/settings] error:", err);
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
