import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { AdminUser } from "@/lib/db/models/AdminUser";
import { cookieOptions, SESSION_COOKIE, signSessionToken, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    await connectDB();
    const user = await AdminUser.findOne({ email });
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = signSessionToken({
      id: String(user._id),
      email: user.email,
      name: user.name,
    });

    const res = NextResponse.json({
      ok: true,
      user: { id: String(user._id), name: user.name, email: user.email },
    });
    res.cookies.set(SESSION_COOKIE, token, cookieOptions());
    return res;
  } catch (err) {
    console.error("[POST /api/auth/login] error:", err);
    return NextResponse.json({ error: "Login failed. Check MongoDB connection." }, { status: 500 });
  }
}
