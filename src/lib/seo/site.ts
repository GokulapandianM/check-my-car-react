// Single source for the public site address and the pages search engines
// should index. Used by robots.txt, sitemap.xml and canonical URLs.
export const SITE_URL = "https://www.checkmycar.co.in";

// Only real, finished pages. "Coming soon" placeholders are deliberately
// left out (and marked noindex) so thin pages don't drag down rankings —
// add a page here once it has real content.
export const INDEXABLE_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/services/used-car-inspection", priority: 0.9 },
  { path: "/services/new-car-pdi", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/refund-policy", priority: 0.3 },
];

// Shared by every "coming soon" placeholder page.
export const NOINDEX = { index: false, follow: true } as const;

// Official social profiles. Only list accounts that really exist — each
// one is shown in the footer and given to Google as "sameAs".
export const INSTAGRAM_HANDLE = "checkmy.car";
export const INSTAGRAM_URL = "https://www.instagram.com/checkmy.car/";
export const SOCIAL_PROFILES = [INSTAGRAM_URL];
