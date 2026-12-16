import type { MetadataRoute } from "next";
import { INDEXABLE_PAGES, SITE_URL } from "@/lib/seo/site";

// Served at /sitemap.xml — submit this URL in Google Search Console.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return INDEXABLE_PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
  }));
}
