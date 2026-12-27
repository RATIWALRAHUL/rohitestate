export interface ImageKitUploadResult {
  fileId: string;
  name: string;
  url: string;
  webpUrl: string;
  thumbnailUrl?: string;
}

export function isImageKitConfigured(): boolean {
  return Boolean(process.env.IMAGEKIT_PRIVATE_KEY && process.env.IMAGEKIT_PUBLIC_KEY);
}

/**
 * Appends ImageKit's WebP auto-format & quality transform so every image serves as WebP.
 */
export function toWebpUrl(url: string, quality = 82): string {
  if (!url || !url.includes("ik.imagekit.io")) return url;
  if (url.includes("tr=")) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}tr=f-webp,q-${quality}`;
}

/**
 * Uploads a Buffer or Blob to ImageKit using the documented REST Upload API
 * with HTTP Basic auth (private key as username, empty password).
 */
export async function uploadToImageKit({
  file,
  fileName,
  folder = "/plotinnavimumbai/projects",
}: {
  file: Blob | Buffer;
  fileName: string;
  folder?: string;
}): Promise<ImageKitUploadResult> {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("IMAGEKIT_PRIVATE_KEY is not configured in .env.local");
  }

  const form = new FormData();
  const blob =
    file instanceof Blob
      ? file
      : new Blob([new Uint8Array(file)], { type: "application/octet-stream" });
  form.append("file", blob, fileName);
  form.append("fileName", fileName);
  form.append("folder", folder);
  form.append("useUniqueFileName", "true");

  const auth = Buffer.from(`${privateKey}:`).toString("base64");
  const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
    },
    body: form,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ImageKit upload failed (${res.status}): ${errText}`);
  }

  const data = await res.json();
  return {
    fileId: data.fileId,
    name: data.name,
    url: data.url,
    webpUrl: toWebpUrl(data.url),
    thumbnailUrl: data.thumbnailUrl,
  };
}
