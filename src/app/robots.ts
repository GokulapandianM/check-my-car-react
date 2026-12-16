import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

// Served at /robots.txt. Private, logged-in areas are kept out of crawling;
// the booking flow and placeholder pages use a noindex tag instead (a
// crawler has to be able to fetch a page to see its noindex).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/admin", "/api/", "/report/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
