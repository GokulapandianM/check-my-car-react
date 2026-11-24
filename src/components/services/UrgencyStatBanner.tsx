import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

interface UrgencyStatBannerProps {
  Icon: LucideIcon;
  stat: string;
  description: string;
  sourceNote?: string;
  theme?: "warning" | "danger";
}

/**
 * Standalone highlighted-statistic banner. `stat` is a compound string
 * (e.g. "1 in 3"), so this uses the standard scroll-in `Reveal` rather
 * than a bespoke count-up — a literal 0-to-N counter doesn't cleanly
 * apply to text that isn't a plain number.
 */
export function UrgencyStatBanner({
  Icon,
  stat,
  description,
  sourceNote,
  theme = "warning",
}: UrgencyStatBannerProps) {
  const isDanger = theme === "danger";

  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <div
            className={cn(
              "flex flex-col items-center gap-4 rounded-2xl border p-8 text-center sm:flex-row sm:text-left",
              isDanger
                ? "border-[#fecaca] bg-[#fef2f2]"
                : "border-[#fde68a] bg-[#fffbeb]"
            )}
          >
            <div
              className={cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-full",
                isDanger ? "bg-[#fee2e2] text-primary" : "bg-[#fef3c7] text-[#92400e]"
              )}
            >
              <Icon className="h-7 w-7" />
            </div>
            <div>
              <div
                className={cn(
                  "font-heading text-3xl font-bold",
                  isDanger ? "text-primary" : "text-[#92400e]"
                )}
              >
                {stat}
              </div>
              <p className="mt-1 text-base text-[#374151]">{description}</p>
              {sourceNote && (
                <p className="mt-2 text-xs text-muted-foreground">{sourceNote}</p>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
