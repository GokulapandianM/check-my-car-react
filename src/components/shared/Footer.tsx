import Link from "next/link";
import { InstagramIcon } from "@/components/shared/icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/seo/site";

const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [
      { href: "/services/used-car-inspection", label: "Used Car Inspection" },
      { href: "/services/new-car-pdi", label: "New Car PDI" },
    ],
  },
  {
    title: "Cities",
    links: [{ href: "/cities/chennai", label: "Chennai" }],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "#", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

// Only accounts that actually exist — add more here when they're created.
const SOCIALS = [
  { name: `Instagram @${INSTAGRAM_HANDLE}`, href: INSTAGRAM_URL, Icon: InstagramIcon },
];

export function Footer() {
  return (
    <footer className="bg-foreground px-6 pb-8 pt-16 text-[#cbd0d9]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-11 md:grid-cols-4">
          <div className="col-span-2 min-w-[200px] md:col-span-1">
            <div className="mb-3 flex items-baseline gap-0.5 font-heading text-2xl font-bold text-white">
              Check My Car
              <span className="text-primary">.</span>
            </div>
            <p className="max-w-[26ch] text-[14.5px] leading-[1.6]">
              Know Before You Buy. Doorstep used car inspection and new car
              PDI in Chennai.
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <div className="mb-4 text-[15px] font-semibold text-white">
                {col.title}
              </div>
              <div className="flex flex-col gap-[11px]">
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-[#9ca3af] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-7">
          <div className="text-[13.5px] text-[#9ca3af]">
            © {new Date().getFullYear()} Check My Car. All rights reserved.{" "}
            <span aria-hidden>·</span>{" "}
            <Link href="/privacy" className="text-[#9ca3af] hover:text-white">
              Privacy Policy
            </Link>{" "}
            <span aria-hidden>·</span>{" "}
            <Link href="/terms" className="text-[#9ca3af] hover:text-white">
              Terms
            </Link>{" "}
            <span aria-hidden>·</span>{" "}
            <Link
              href="/refund-policy"
              className="text-[#9ca3af] hover:text-white"
            >
              Refund Policy
            </Link>
          </div>
          <div className="flex gap-3">
            {SOCIALS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-white/[0.08] text-[#cbd0d9] transition-all hover:bg-primary hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
