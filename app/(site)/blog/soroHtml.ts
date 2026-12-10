import type { SoroArticle, SoroArticleSummary, SoroPage } from "../../lib/soro";
import { soroArticlePath } from "../../lib/soro";

/**
 * Builds the same markup (same class names) the official Soro embed renders,
 * so the server-rendered copy and the client embed look identical and the
 * hand-over causes no layout shift. The embed replaces this HTML when it runs.
 */

function esc(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonLdTag(data: object) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function wrap(inner: string) {
  return `<div class="soro-blog" data-theme="light" data-ssr="true"><div class="soro-blog-content">${inner}</div></div>`;
}

function card(a: SoroArticleSummary) {
  const href = esc(soroArticlePath(a.slug));
  return (
    `<a href="${href}" class="soro-blog-card" data-slug="${esc(a.slug)}">` +
    (a.image
      ? `<img class="soro-blog-card-image" src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy" width="140" height="100">`
      : "") +
    `<div class="soro-blog-card-content"><h2 class="soro-blog-card-title">${esc(a.title)}</h2>` +
    (a.excerpt ? `<p class="soro-blog-card-excerpt">${esc(a.excerpt)}</p>` : "") +
    (a.isoDate ? `<time class="soro-blog-card-date" datetime="${esc(a.isoDate)}">${esc(a.date ?? a.isoDate)}</time>` : "") +
    `</div></a>`
  );
}

export function renderListHtml(page: SoroPage, siteUrl: string) {
  if (page.articles.length === 0) return "";
  let html = `<section class="soro-blog-list" aria-label="Članki bloga">${page.articles.map(card).join("")}</section>`;
  if (page.totalPages > 1) {
    html += `<nav class="soro-blog-pager" aria-label="Ostranjevanje">`;
    for (let n = 1; n <= page.totalPages; n++) {
      html +=
        n === page.page
          ? `<span class="soro-blog-pager-current" aria-current="page">${n}</span>`
          : `<a href="${n === 1 ? "/blog" : `/blog?page=${n}`}" data-page="${n}">${n}</a>`;
    }
    html += `</nav>`;
  }
  html += jsonLdTag({
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    name: "Midnight Auto Studio Blog",
    url: `${siteUrl}/blog`,
    blogPost: page.articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      description: a.excerpt,
      datePublished: a.isoDate,
      url: `${siteUrl}${soroArticlePath(a.slug)}`,
      ...(a.image ? { image: a.image } : {}),
    })),
  });
  return wrap(html);
}

export function renderArticleHtml(article: SoroArticle, siteUrl: string) {
  const url = `${siteUrl}${soroArticlePath(article.slug)}`;
  let html =
    `<div class="soro-blog-header"><a href="/blog" class="soro-blog-back">&larr; Vsi članki</a></div>` +
    `<article class="soro-blog-article"><header><h1 class="soro-blog-article-title">${esc(article.title)}</h1>` +
    (article.isoDate
      ? `<time class="soro-blog-article-date" datetime="${esc(article.isoDate)}">${esc(article.date ?? article.isoDate)}</time>`
      : "") +
    `</header>` +
    (article.image ? `<img class="soro-blog-article-image" src="${esc(article.image)}" alt="${esc(article.title)}">` : "") +
    // Article HTML is sanitised by Soro; the official embed injects it the same way.
    `<div class="soro-blog-article-content">${article.content}</div></article>`;
  html += jsonLdTag({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate,
    url,
    mainEntityOfPage: url,
    inLanguage: "sl-SI",
    ...(article.image ? { image: article.image } : {}),
    author: { "@type": "Organization", name: "Midnight Auto Studio", url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
  });
  return wrap(html);
}
