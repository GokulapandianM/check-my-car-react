import Link from "next/link";
import type { Metadata } from "next";

// Login / sign-up pages have nothing for search results.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <Link
        href="/"
        className="relative z-10 mb-8 inline-flex items-baseline gap-1 font-heading text-2xl font-bold tracking-tight text-foreground"
      >
        Check My Car
        <span className="h-2 w-2 translate-y-[-2px] rounded-full bg-primary" />
      </Link>
      <div className="relative z-10 w-full max-w-sm">{children}</div>
    </div>
  );
}
