import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo/site";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { cn } from "@/lib/utils/cn";
import { Providers } from "./providers";

// Self-hosted (latin variable fonts) so builds never depend on fetching from Google Fonts.
const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  variable: "--font-heading",
  weight: "500 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-sans",
  weight: "400 600",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-mono",
  weight: "400 500",
  display: "swap",
});

export const metadata: Metadata = {
  // Makes every relative canonical / Open Graph URL absolute.
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Check My Car — Car Inspection in Chennai",
    template: "%s",
  },
  description:
    "Doorstep used car inspection and new car PDI in Chennai. Photo evidence and an instant PDF report.",
  applicationName: "Check My Car",
  openGraph: {
    type: "website",
    siteName: "Check My Car",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={cn(
          "min-h-screen bg-background font-sans text-foreground antialiased",
          dmSans.variable,
          inter.variable,
          jetbrainsMono.variable
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
