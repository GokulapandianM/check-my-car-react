import { NextResponse, type NextRequest } from "next/server";

// The production deployment is also reachable at Vercel's default
// address, which search engines can index as a duplicate of the real
// site. Send those visitors (and crawlers) to the real domain with a
// permanent redirect. Preview deployments use different hostnames and are
// left alone.
const DUPLICATE_HOSTS = new Set(["check-my-car-frontend.vercel.app"]);
const CANONICAL_HOST = "www.checkmycar.co.in";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  if (!DUPLICATE_HOSTS.has(host)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.host = CANONICAL_HOST;
  url.port = "";
  return NextResponse.redirect(url, 308);
}

export const config = {
  // Pages only — skip Next's static assets and files with an extension.
  matcher: ["/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)"],
};
