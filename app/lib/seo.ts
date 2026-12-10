import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "./site";

/**
 * Consistent per-page metadata: title, description, canonical, Open Graph and
 * Twitter card. `title` is the page part only; the root layout's template
 * appends " | Midnight Auto Studio".
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  noindex?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const images = image
    ? [{ url: image, alt: title }]
    : [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "sl_SI",
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}
