import { NextResponse } from "next/server";
import { isImageKitConfigured, uploadToImageKit } from "@/lib/imagekit";
import { requireAdminApi } from "@/lib/auth";

export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    if (!isImageKitConfigured()) {
      return NextResponse.json(
        { error: "ImageKit keys are not configured in .env.local." },
        { status: 503 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") ?? "/plotinnavimumbai/projects").trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const result = await uploadToImageKit({
      file,
      fileName: file.name || `upload-${Date.now()}.webp`,
      folder,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("[POST /api/upload] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed." },
      { status: 500 }
    );
  }
}
