/**
 * Single source of truth for business facts used in metadata, JSON-LD,
 * sitemap and visible contact blocks. Keep NAP (name / address / phone)
 * consistent: change it here, not in individual pages.
 *
 * Only verified facts belong here. Street address, opening hours and city are
 * intentionally absent because they are not published anywhere on the site yet
 * — add them here once they are final and they flow into the LocalBusiness
 * schema automatically.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://midnightautostudio.com"
).replace(/\/$/, "");

export const SITE_NAME = "Midnight Auto Studio";

export const CONTACT = {
  /** Address shown in the booking section on the live site. */
  email: "info.midnightautostudio@gmail.com",
  phoneE164: "+38640813855",
  phoneDisplay: "+386 40 813 855",
  instagram: "https://instagram.com/midnightautostudio.eu",
  instagramHandle: "@midnightautostudio.eu",
} as const;

/** Business facts that are not published yet. Fill in to enrich LocalBusiness schema. */
export const BUSINESS_LOCATION: {
  streetAddress?: string;
  addressLocality?: string;
  postalCode?: string;
  addressCountry: string;
  openingHours?: string[];
  mapsUrl?: string;
} = {
  addressCountry: "SI",
};

/** Content last reviewed — used as sitemap lastModified for static pages. */
export const CONTENT_UPDATED = "2026-12-10";

export const DEFAULT_OG_IMAGE = "/opengraph-image";

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
