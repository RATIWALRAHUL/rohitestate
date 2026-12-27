import { NextResponse } from "next/server";
import { isImageKitConfigured, toWebpUrl } from "@/lib/imagekit";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    if (!isImageKitConfigured()) {
      return NextResponse.json(
        { configured: false, files: [], error: "ImageKit keys are not configured." },
        { status: 503 }
      );
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY!;
    const auth = Buffer.from(`${privateKey}:`).toString("base64");
    const res = await fetch("https://api.imagekit.io/v1/files?limit=100&sort=DESC_CREATED", {
      headers: { Authorization: `Basic ${auth}` },
      cache: "no-store",
    });

    if (!res.ok) {
      const txt = await res.text();
      return NextResponse.json(
        { configured: true, files: [], error: `ImageKit API error (${res.status}): ${txt}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    const files = (Array.isArray(data) ? data : []).map((f) => ({
      fileId: f.fileId,
      name: f.name,
      url: f.url,
      webpUrl: toWebpUrl(f.url),
      thumbnail: f.thumbnail || toWebpUrl(f.url, 60),
      size: f.size,
      filePath: f.filePath,
      createdAt: f.createdAt,
    }));

    return NextResponse.json({ configured: true, count: files.length, files });
  } catch (err) {
    console.error("[GET /api/media] error:", err);
    return NextResponse.json({ error: "Failed to list ImageKit files." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    const { searchParams } = new URL(req.url);
    const fileId = searchParams.get("fileId");
    if (!fileId) {
      return NextResponse.json({ error: "fileId is required." }, { status: 400 });
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      return NextResponse.json({ error: "ImageKit keys not configured." }, { status: 503 });
    }

    const auth = Buffer.from(`${privateKey}:`).toString("base64");
    const res = await fetch(`https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`, {
      method: "DELETE",
      headers: { Authorization: `Basic ${auth}` },
    });

    if (!res.ok && res.status !== 204) {
      const txt = await res.text();
      return NextResponse.json(
        { error: `ImageKit delete failed (${res.status}): ${txt}` },
        { status: res.status }
      );
    }

    return NextResponse.json({ deleted: true, fileId });
  } catch (err) {
    console.error("[DELETE /api/media] error:", err);
    return NextResponse.json({ error: "Failed to delete file." }, { status: 500 });
  }
}
