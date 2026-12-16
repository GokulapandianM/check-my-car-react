import type { Metadata } from "next";

// The booking flow (and its confirmation page) is reached from the
// marketing pages' Book buttons — it shouldn't appear in search results
// on its own.
export const metadata: Metadata = {
  title: "Book an Inspection | Check My Car",
  robots: { index: false, follow: true },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
