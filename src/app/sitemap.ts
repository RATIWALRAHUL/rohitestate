import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// shortcut: only the homepage exists so far — add each route here as it ships.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
