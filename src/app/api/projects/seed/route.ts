import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";
import { getAllProjects } from "@/lib/projects";
import { isImageKitConfigured, uploadToImageKit } from "@/lib/imagekit";
import { requireAdminApi } from "@/lib/auth";

async function uploadLocalIfExists(relPath: string | null | undefined, folder: string) {
  if (!relPath) return "";
  if (relPath.startsWith("http")) return relPath;
  const fullPath = path.join(process.cwd(), "public", relPath.replace(/^\/+/, ""));
  try {
    const buf = await fs.readFile(fullPath);
    const fileName = path.basename(fullPath);
    const res = await uploadToImageKit({ file: buf, fileName, folder });
    return res.webpUrl;
  } catch {
    return relPath;
  }
}

/**
 * Seeds all 5 verified Riyasat projects into MongoDB.
 * Pass { uploadImages: true } to also upload each project's images to ImageKit and store WebP URLs.
 */
export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  try {
    const uri = process.env.MONGODB_URI ?? "";
    if (!uri || uri.includes("<db_password>")) {
      return NextResponse.json(
        { error: "Replace <db_password> in .env.local with your real MongoDB Atlas password first." },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const shouldUpload = Boolean(body?.uploadImages) && isImageKitConfigured();

    await connectDB();
    const localProjects = getAllProjects();
    const seeded: { slug: string; name: string; uploadedCount: number }[] = [];

    for (let i = 0; i < localProjects.length; i++) {
      const p = localProjects[i];
      const folder = `/plotinnavimumbai/projects/${p.slug}`;
      let uploadedCount = 0;

      let heroImage = p.heroImage;
      let overviewImage = p.overviewImage ?? "";
      let layoutImage = p.layoutImage ?? "";
      let qrImage = p.qrImage ?? "";
      let gallery = p.gallery;

      if (shouldUpload) {
        const cache = new Map<string, string>();
        const sync = async (rp: string | null | undefined) => {
          if (!rp) return "";
          if (cache.has(rp)) return cache.get(rp)!;
          const webpUrl = await uploadLocalIfExists(rp, folder);
          if (webpUrl.includes("ik.imagekit.io")) uploadedCount++;
          cache.set(rp, webpUrl);
          return webpUrl;
        };

        heroImage = await sync(p.heroImage);
        overviewImage = await sync(p.overviewImage);
        layoutImage = await sync(p.layoutImage);
        qrImage = await sync(p.qrImage);

        const nextGallery: string[] = [];
        for (const g of p.gallery) {
          nextGallery.push(await sync(g));
        }
        gallery = nextGallery;
      }

      await ProjectModel.findOneAndUpdate(
        { slug: p.slug },
        {
          $set: {
            slug: p.slug,
            name: p.name,
            tagline: p.tagline,
            status: p.status,
            theme: p.theme,
            rera_number: p.rera_number,
            approvals: p.approvals,
            land_area: p.land_area,
            location: p.location,
            units: p.units,
            plot_sizes: p.plot_sizes,
            roads: p.roads,
            description: p.description,
            highlights: p.highlights,
            amenities: p.amenities,
            connectivity: p.connectivity,
            source_url: p.source_url,
            pdfs: p.pdfs,
            heroWord: p.heroWord,
            heroImage,
            overviewImage,
            layoutImage,
            qrImage,
            gallery,
            featured: i < 3,
            isPublished: true,
            order: i + 1,
          },
        },
        { upsert: true, new: true }
      );

      seeded.push({ slug: p.slug, name: p.name, uploadedCount });
    }

    return NextResponse.json({
      ok: true,
      uploadedToImageKit: shouldUpload,
      seededCount: seeded.length,
      seeded,
    });
  } catch (err) {
    console.error("[POST /api/projects/seed] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Seed failed." },
      { status: 500 }
    );
  }
}
