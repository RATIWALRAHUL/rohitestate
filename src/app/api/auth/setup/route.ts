import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { AdminUser } from "@/lib/db/models/AdminUser";
import { cookieOptions, hashPassword, SESSION_COOKIE, signSessionToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    await connectDB();
    const existingCount = await AdminUser.countDocuments();
    if (existingCount > 0) {
      return NextResponse.json(
        { error: "Setup is locked — an admin account already exists." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid name and email are required." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const user = await AdminUser.create({
      name,
      email,
      passwordHash: hashPassword(password),
      role: "admin",
      lastLoginAt: new Date(),
    });

    const token = signSessionToken({
      id: String(user._id),
      email: user.email,
      name: user.name,
    });

    const res = NextResponse.json({
      created: true,
      user: { id: String(user._id), name: user.name, email: user.email },
    });
    res.cookies.set(SESSION_COOKIE, token, cookieOptions());
    return res;
  } catch (err) {
    console.error("[POST /api/auth/setup] error:", err);
    return NextResponse.json({ error: "Failed to create admin account." }, { status: 500 });
  }
}
