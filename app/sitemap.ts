import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, SITE_URL } from "./lib/site";
import { SERVICE_ORDER, servicePath } from "./lib/services";
import { getAllSoroArticles, soroArticlePath } from "./lib/soro";

// Re-generate hourly so newly published Soro articles appear without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const updated = new Date(CONTENT_UPDATED);

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/storitve`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    ...SERVICE_ORDER.map((slug) => ({
      url: `${SITE_URL}${servicePath(slug)}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/kontakt`, lastModified: updated, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, lastModified: updated, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified: updated, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/cookies`, lastModified: updated, changeFrequency: "yearly", priority: 0.2 },
  ];

  // Only articles that Soro actually returns — never invented URLs. If Soro is
  // unreachable the sitemap still ships with the static pages.
  const articles = await getAllSoroArticles();
  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}${soroArticlePath(a.slug)}`,
    ...(a.isoDate && !Number.isNaN(Date.parse(a.isoDate)) ? { lastModified: new Date(a.isoDate) } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...articlePages];
}
