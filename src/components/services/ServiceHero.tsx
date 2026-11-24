import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { cn } from "@/lib/utils/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface CtaLink {
  label: string;
  href: string;
}

interface ServiceHeroProps {
  breadcrumb: BreadcrumbItem[];
  badge?: string;
  title: ReactNode;
  subtitle: string;
  inlineNotice?: ReactNode;
  primaryCta: CtaLink;
  secondaryCta?: CtaLink;
  mockup: ReactNode;
  theme?: "dark" | "light";
  accentStrip?: boolean;
}

/**
 * Shared hero shell for service pages (Used Car / PDI / OBD): breadcrumb,
 * optional badge, headline, subtext and two CTAs on one side, a
 * page-specific mockup slot on the other. Pure server component — the
 * source design has no interactivity here beyond CSS.
 */
export function ServiceHero({
  breadcrumb,
  badge,
  title,
  subtitle,
  inlineNotice,
  primaryCta,
  secondaryCta,
  mockup,
  theme = "dark",
  accentStrip = false,
}: ServiceHeroProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        isDark ? "bg-charcoal text-white" : "text-foreground"
      )}
      style={
        isDark
          ? undefined
          : { background: "linear-gradient(180deg, #fff 0%, #F8F9FA 100%)" }
      }
    >
      {isDark && (
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 22px)",
          }}
        />
      )}

      {accentStrip && (
        <div className="absolute inset-y-0 left-0 w-1.5 bg-primary" />
      )}

      <Container className="relative grid grid-cols-1 items-center gap-12 py-11 pb-[72px] lg:grid-cols-2">
        <div>
          <div
            className={cn(
              "mb-[22px] text-[13.5px]",
              isDark ? "text-gray-400" : "text-muted-foreground"
            )}
          >
            {breadcrumb.map((item, index) => (
              <span key={item.label}>
                {index > 0 && <span className="opacity-50"> › </span>}
                {item.href ? (
                  <Link href={item.href} className="hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span className={isDark ? "text-white" : "text-foreground"}>
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </div>

          {badge && (
            <div
              className={cn(
                "mb-5 inline-flex items-center rounded-full px-3.5 py-[7px] text-[13px] font-semibold uppercase tracking-[0.04em]",
                isDark
                  ? "border border-white/10 bg-white/[0.08] text-gray-200"
                  : "bg-[rgba(232,51,58,0.10)] text-primary"
              )}
            >
              {badge}
            </div>
          )}

          <h1 className="max-w-[16ch] text-balance font-heading text-[clamp(32px,5vw,52px)] font-bold leading-[1.1]">
            {title}
          </h1>

          <p
            className={cn(
              "mt-[22px] max-w-[50ch] text-[clamp(15px,2vw,18px)] leading-relaxed",
              isDark ? "text-gray-300" : "text-muted-foreground"
            )}
          >
            {subtitle}
          </p>

          {inlineNotice && <div className="mt-[22px]">{inlineNotice}</div>}

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button
              asChild
              size="lg"
              className="h-auto rounded-xl px-[26px] py-[15px] text-base shadow-[0_8px_22px_rgba(232,51,58,0.32)] transition-all hover:-translate-y-px"
            >
              <Link href={primaryCta.href}>{primaryCta.label}</Link>
            </Button>
            {secondaryCta && (
              <Button
                asChild
                variant="outline"
                size="lg"
                className={cn(
                  "h-auto rounded-xl px-[26px] py-[15px] text-base transition-all",
                  isDark &&
                    "border-white/25 bg-transparent text-white hover:bg-white/[0.08] hover:text-white"
                )}
              >
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>

        <div>{mockup}</div>
      </Container>
    </section>
  );
}
