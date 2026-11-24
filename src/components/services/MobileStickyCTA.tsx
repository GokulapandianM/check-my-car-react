import Link from "next/link";
import { Button } from "@/components/ui/button";

interface MobileStickyCTAProps {
  ctaText: string;
  ctaHref: string;
}

/**
 * Fixed-position CTA bar shown only on mobile. Plain CSS positioning —
 * no scroll-tracking JS needed — so this stays a server component.
 */
export function MobileStickyCTA({ ctaText, ctaHref }: MobileStickyCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white p-3 shadow-[0_-4px_20px_rgba(17,24,39,0.08)] md:hidden">
      <Button
        asChild
        size="lg"
        className="h-auto w-full rounded-xl py-3.5 text-base"
      >
        <Link href={ctaHref}>{ctaText}</Link>
      </Button>
    </div>
  );
}
