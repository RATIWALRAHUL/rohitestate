import { cache } from "react";
import projectsRaw from "../../public/projects/ALL_PROJECTS.json";
import { connectDB } from "@/lib/db/connect";
import { ProjectModel } from "@/lib/db/models/Project";

export interface RawProject {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  theme: string;
  rera_number: string;
  approvals: string;
  land_area: string;
  location: string;
  units: string;
  plot_sizes: string;
  roads: string;
  description: string;
  highlights: string[];
  amenities: string[];
  connectivity: string[];
  source_url: string;
  pdfs: string[];
  image_count: number;
  images_folder: string;
  images: string[];
}

export interface Project extends RawProject {
  heroWord: string;
  heroImage: string;
  overviewImage: string | null;
  layoutImage: string | null;
  qrImage: string | null;
  gallery: string[];
}

const HERO_WORD_MAP: Record<string, string> = {
  "the-riyasat-sankalp": "SANKALP",
  "sankalp-meadows": "MEADOWS",
  "riyasat-bliss": "BLISS",
  "riyasat-montera": "MONTERA",
  "riyasat-royalcrest": "ROYALCREST",
};

const HERO_IMAGE_MAP: Record<string, string> = {
  "the-riyasat-sankalp": "/projects/the-riyasat-sankalp/images/entry-gate-banner.png",
  "sankalp-meadows": "/projects/sankalp-meadows/images/banner.jpg",
  "riyasat-bliss": "/projects/riyasat-bliss/images/gallery_01.jpg",
  "riyasat-montera": "/projects/riyasat-montera/images/banner.jpg",
  "riyasat-royalcrest": "/projects/riyasat-royalcrest/images/banner.jpg",
};

function enrich(raw: RawProject): Project {
  const paths = raw.images.map((p) => (p.startsWith("/") || p.startsWith("http") ? p : `/${p}`));
  const isQr = (p: string) => /qr|scanner/i.test(p);
  const isLayout = (p: string) => /layout|map\./i.test(p);
  const isOverview = (p: string) => /overview\.|about\./i.test(p);

  const qrImage = paths.find(isQr) ?? null;
  const layoutImage = paths.find(isLayout) ?? null;
  const overviewImage = paths.find(isOverview) ?? null;
  const gallery = paths.filter((p) => !isQr(p) && !isLayout(p));

  return {
    ...raw,
    heroWord: HERO_WORD_MAP[raw.slug] ?? raw.name.split(" ").pop()?.toUpperCase() ?? "PLOT",
    heroImage: HERO_IMAGE_MAP[raw.slug] ?? gallery[0] ?? "/images/hero-land-panoramic.jpg",
    overviewImage: overviewImage ?? gallery[0] ?? null,
    layoutImage,
    qrImage,
    gallery,
  };
}

const ALL_PROJECTS: Project[] = (projectsRaw as RawProject[]).map(enrich);

export function getAllProjects(): Project[] {
  return ALL_PROJECTS;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}

export function getOtherProjects(slug: string): Project[] {
  return ALL_PROJECTS.filter((p) => p.slug !== slug);
}

function isDbConfigured(): boolean {
  const uri = process.env.MONGODB_URI ?? "";
  return Boolean(uri) && !uri.includes("<db_password>");
}

// cache() dedupes repeated calls within one request (e.g. generateMetadata +
// the page body + getLiveOtherProjects would otherwise each re-query Mongo).
export const getLiveProjects = cache(async (): Promise<Project[]> => {
  if (!isDbConfigured()) return ALL_PROJECTS;
  try {
    await connectDB();
    const docs = await ProjectModel.find({ isPublished: { $ne: false } })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    if (!docs.length) return ALL_PROJECTS;
    return docs.map((d) => ({
      slug: d.slug,
      name: d.name,
      tagline: d.tagline,
      status: d.status,
      theme: d.theme,
      rera_number: d.rera_number,
      approvals: d.approvals,
      land_area: d.land_area,
      location: d.location,
      units: d.units,
      plot_sizes: d.plot_sizes,
      roads: d.roads,
      description: d.description,
      highlights: d.highlights ?? [],
      amenities: d.amenities ?? [],
      connectivity: d.connectivity ?? [],
      source_url: d.source_url ?? "",
      pdfs: d.pdfs ?? [],
      image_count: d.gallery?.length ?? 0,
      images_folder: "",
      images: d.gallery ?? [],
      heroWord: d.heroWord || d.name.split(" ").pop()?.toUpperCase() || "PLOT",
      heroImage: d.heroImage || "/images/hero-land-panoramic.jpg",
      overviewImage: d.overviewImage || null,
      layoutImage: d.layoutImage || null,
      qrImage: d.qrImage || null,
      gallery: d.gallery ?? [],
    }));
  } catch {
    return ALL_PROJECTS;
  }
});

export async function getLiveProjectBySlug(slug: string): Promise<Project | undefined> {
  const list = await getLiveProjects();
  return list.find((p) => p.slug === slug);
}

export async function getLiveOtherProjects(slug: string): Promise<Project[]> {
  const list = await getLiveProjects();
  return list.filter((p) => p.slug !== slug);
}
