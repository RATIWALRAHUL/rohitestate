import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { AdminUser } from "@/lib/db/models/AdminUser";
import { generateResetToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    await connectDB();
    const user = await AdminUser.findOne({ email });

    // Always return a generic success message to prevent email enumeration
    if (!user) {
      return NextResponse.json({
        ok: true,
        message: "If an admin account exists with this email, a reset link has been generated.",
      });
    }

    const { rawToken, tokenHash, expiresAt } = generateResetToken();
    user.resetTokenHash = tokenHash;
    user.resetTokenExpiry = expiresAt;
    await user.save();

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL && process.env.NODE_ENV === "production"
        ? process.env.NEXT_PUBLIC_SITE_URL
        : req.headers.get("origin") || "http://localhost:3000";
    const resetUrl = `${origin}/admin/reset-password?token=${encodeURIComponent(rawToken)}`;

    // In local development (or when no email API key is configured), return the one-time link for immediate testing
    const isDevOrNoEmail = process.env.NODE_ENV !== "production" || !process.env.EMAIL_API_KEY;
    if (isDevOrNoEmail) {
      console.log("[Password Reset Link]", resetUrl);
    }

    return NextResponse.json({
      ok: true,
      message: "Reset link generated (valid for 15 minutes).",
      ...(isDevOrNoEmail ? { devResetUrl: resetUrl } : {}),
    });
  } catch (err) {
    console.error("[POST /api/auth/forgot-password] error:", err);
    return NextResponse.json({ error: "Could not process reset request." }, { status: 500 });
  }
}
