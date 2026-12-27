import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { AdminUser } from "@/lib/db/models/AdminUser";
import { hashPassword, hashResetToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const token = String(body?.token ?? "").trim();
    const password = String(body?.password ?? "");

    if (!token) {
      return NextResponse.json({ error: "Reset token is missing." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters." },
        { status: 400 }
      );
    }

    await connectDB();
    const tokenHash = hashResetToken(token);
    const user = await AdminUser.findOne({
      resetTokenHash: tokenHash,
      resetTokenExpiry: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.json(
        { error: "This reset link is invalid or has expired. Request a new one." },
        { status: 400 }
      );
    }

    user.passwordHash = hashPassword(password);
    user.resetTokenHash = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();

    return NextResponse.json({ ok: true, message: "Password updated successfully." });
  } catch (err) {
    console.error("[POST /api/auth/reset-password] error:", err);
    return NextResponse.json({ error: "Failed to reset password." }, { status: 500 });
  }
}
