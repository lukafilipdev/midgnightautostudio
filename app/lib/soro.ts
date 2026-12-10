/**
 * Server-only module (imported only from Server Components and route files).
 *
 * Server-side reader for the Midnight Auto Studio blog published by Soro
 * (trysoro.com).
 *
 * The official Soro embed (`/api/embed/<token>`) renders articles in the
 * browser by fetching JSON from the same public, read-only endpoints used
 * here. Reading them on the server lets us put the article text, title,
 * description, canonical URL and BlogPosting schema into the initial HTML,
 * so crawlers do not depend on executing third-party JavaScript.
 *
 * These endpoints are not a documented public API. Every call is wrapped so a
 * change or outage only removes the server-rendered copy — the official embed
 * keeps working on the client. If Soro ever offers a documented headless API
 * or webhook export, swap the implementation here; nothing else needs to change.
 */

export const SORO_TOKEN = "ec594fef-62c7-4b31-b4e2-625f28da68e7";
export const SORO_EMBED_SRC = `https://app.trysoro.com/api/embed/${SORO_TOKEN}`;
const SORO_API = `https://app.trysoro.com/api/embed/${SORO_TOKEN}`;

/** Matches the embed's own cache lifetime (Cache-Control: max-age=3600). */
const REVALIDATE_SECONDS = 3600;

export interface SoroArticleSummary {
  slug: string;
  title: string;
  excerpt?: string;
  image?: string;
  date?: string;
  isoDate?: string;
}

export interface SoroArticle extends SoroArticleSummary {
  /** HTML sanitised by Soro before delivery (the embed injects it as-is). */
  content: string;
}

export interface SoroPage {
  page: number;
  totalPages: number;
  articles: SoroArticleSummary[];
}

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,200}$/i;

export function isValidSlug(slug: string | undefined | null): slug is string {
  return typeof slug === "string" && SLUG_RE.test(slug);
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["soro-blog"] },
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getSoroPage(page = 1): Promise<SoroPage | null> {
  const data = await getJson<SoroPage>(`${SORO_API}/articles?page=${page}`);
  if (!data || !Array.isArray(data.articles)) return null;
  return {
    page: data.page,
    totalPages: data.totalPages,
    articles: data.articles.filter((a) => isValidSlug(a.slug)),
  };
}

export async function getSoroArticle(slug: string): Promise<SoroArticle | null> {
  if (!isValidSlug(slug)) return null;
  const data = await getJson<SoroArticle>(
    `${SORO_API}/articles/${encodeURIComponent(slug)}`,
  );
  if (!data || typeof data.content !== "string" || !data.title) return null;
  return data;
}

/** Every published article across all pages (for the sitemap). Capped for safety. */
export async function getAllSoroArticles(maxPages = 20): Promise<SoroArticleSummary[]> {
  const first = await getSoroPage(1);
  if (!first) return [];
  const all = [...first.articles];
  const last = Math.min(first.totalPages, maxPages);
  for (let p = 2; p <= last; p++) {
    const next = await getSoroPage(p);
    if (!next) break;
    all.push(...next.articles);
  }
  return all;
}

/** Canonical path of an article, matching the URL the embed itself uses. */
export function soroArticlePath(slug: string) {
  return `/blog?post=${encodeURIComponent(slug)}`;
}
