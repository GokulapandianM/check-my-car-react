import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

interface ProblemSolutionSplitProps {
  label: string;
  title: string;
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
  theme?: "light" | "dark";
  id?: string;
}

/**
 * Two-column contrast layout: a "problem" list on one side, a
 * "solution" list on the other, each item marked with an X or check.
 * `theme` controls the left column's surface — "light" (white, red top
 * border) for light-hero pages, "dark" for pages that are dark
 * throughout (e.g. OBD) — the right column always stays the
 * emphasized dark/solution side either way.
 */
export function ProblemSolutionSplit({
  label,
  title,
  leftTitle,
  leftItems,
  rightTitle,
  rightItems,
  theme = "light",
  id,
}: ProblemSolutionSplitProps) {
  return (
    <section id={id} className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            {label}
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal direction="left">
            <div
              className={cn(
                "h-full rounded-2xl border-t-4 border-t-primary p-[30px]",
                theme === "dark"
                  ? "border border-white/10 bg-charcoal text-white"
                  : "border border-border bg-white text-foreground"
              )}
            >
              <h3 className="mb-5 flex items-center gap-2.5 text-xl font-semibold">
                <span className="text-primary">✕</span> {leftTitle}
              </h3>
              <div className="flex flex-col gap-3.5">
                {leftItems.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-[15px]">
                    <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#fee2e2] text-xs font-bold text-primary">
                      ✕
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="h-full rounded-2xl bg-charcoal p-[30px] text-white">
              <h3 className="mb-5 flex items-center gap-2.5 text-xl font-semibold text-white">
                <span className="text-[#4ade80]">✓</span> {rightTitle}
              </h3>
              <div className="flex flex-col gap-3.5">
                {rightItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-gray-200"
                  >
                    <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[rgba(74,222,128,0.18)] text-xs font-bold text-[#4ade80]">
                      ✓
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
