import type { Metadata } from "next";
import { NOINDEX } from "@/lib/seo/site";

// Placeholder ("coming soon") page — kept out of search results until it
// has real content (then remove this and add it to INDEXABLE_PAGES).
export const metadata: Metadata = { robots: NOINDEX };

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <h1 className="font-heading text-3xl font-bold text-foreground">Services</h1>
      <p className="mt-2 text-muted-foreground">
        Used Car Inspection and New Car PDI — details coming soon.
      </p>
    </div>
  );
}
