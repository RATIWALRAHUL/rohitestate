import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { AdminUser } from "@/lib/db/models/AdminUser";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  let needsSetup = false;

  try {
    await connectDB();
    const count = await AdminUser.countDocuments();
    needsSetup = count === 0;
  } catch {
    needsSetup = false;
  }

  return NextResponse.json({
    authenticated: Boolean(session),
    needsSetup,
    user: session
      ? { id: session.sub, email: session.email, name: session.name, role: session.role }
      : null,
  });
}
