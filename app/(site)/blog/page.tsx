import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "../../components/SiteChrome";
import { JsonLd, breadcrumbLd } from "../../components/JsonLd";
import { pageMetadata } from "../../lib/seo";
import { SITE_URL, absoluteUrl } from "../../lib/site";
import { SERVICES, SERVICE_ORDER, servicePath } from "../../lib/services";
import {
  SORO_EMBED_SRC,
  getSoroArticle,
  getSoroPage,
  isValidSlug,
  soroArticlePath,
} from "../../lib/soro";
import { renderArticleHtml, renderListHtml } from "./soroHtml";
import { SoroBlogEmbed } from "./SoroBlogEmbed";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const BLOG_TITLE = "Blog: PPF, car wrap in nega vozila";
const BLOG_DESCRIPTION =
  "Nasveti in članki Midnight Auto Studio o PPF zaščitni foliji, car wrapu, zatemnitvi stekel, detailingu in negi premium vozil.";

function one(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

function parsePage(v: string | undefined) {
  const n = v ? Number.parseInt(v, 10) : 1;
  return Number.isFinite(n) && n >= 1 && n <= 1000 ? n : 1;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  const slug = one(params.post);

  if (isValidSlug(slug)) {
    const article = await getSoroArticle(slug);
    if (article) {
      return pageMetadata({
        title: article.title,
        description: article.excerpt || BLOG_DESCRIPTION,
        path: soroArticlePath(article.slug),
        type: "article",
        image: article.image,
      });
    }
    // Unknown or deleted article: keep it out of the index, point to the list.
    return { ...pageMetadata({ title: "Blog", description: BLOG_DESCRIPTION, path: "/blog", noindex: true }) };
  }

  const page = parsePage(one(params.page));
  return pageMetadata({
    title: page > 1 ? `${BLOG_TITLE} – stran ${page}` : BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    path: page > 1 ? `/blog?page=${page}` : "/blog",
  });
}

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const slug = one(params.post);

  const article = isValidSlug(slug) ? await getSoroArticle(slug) : null;
  const list = article ? null : await getSoroPage(parsePage(one(params.page)));

  const initialHtml = article
    ? renderArticleHtml(article, SITE_URL)
    : list
      ? renderListHtml(list, SITE_URL)
      : "";

  const crumbs = article
    ? [
        { name: "Domov", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: article.title },
      ]
    : [{ name: "Domov", href: "/" }, { name: "Blog" }];

  return (
    <>
      <JsonLd
        data={breadcrumbLd(
          crumbs.map((c) => ({
            name: c.name,
            url: c.href ? absoluteUrl(c.href) : absoluteUrl(article ? soroArticlePath(article.slug) : "/blog"),
          })),
        )}
      />

      <section className="px-6 pb-10 pt-12 md:pt-16">
        <div className="mx-auto max-w-[800px]">
          <Breadcrumbs items={crumbs} />
          {/* Article pages carry their own <h1> inside the article markup. */}
          {!article && (
            <>
              <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-white/60 md:text-xs">
                JOURNAL
              </p>
              <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-[0.04em] md:text-4xl">
                Blog Midnight Auto Studio
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-[1.7] text-white/65 md:text-[15px]">
                Članki o PPF zaščitni foliji, car wrapu, zatemnitvi stekel in negi premium vozil.
              </p>
            </>
          )}
        </div>
      </section>

      <section className="px-6 pb-20" aria-label={article ? undefined : "Članki"}>
        <div className="mx-auto max-w-[800px]">
          {/* Keyed by view: if the router re-renders this page for another
              article/page (e.g. Back/Forward), the embed remounts cleanly. */}
          <SoroBlogEmbed
            key={article ? `post:${article.slug}` : `page:${list?.page ?? 1}`}
            src={SORO_EMBED_SRC}
            initialHtml={initialHtml}
          />
        </div>
      </section>

      <section className="border-t border-white/[0.06] px-6 py-16">
        <div className="mx-auto max-w-[800px]">
          <h2 className="text-lg font-semibold tracking-[0.06em] md:text-xl">Storitve studia</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {SERVICE_ORDER.map((s) => (
              <li key={s}>
                <Link
                  href={servicePath(s)}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.08] px-5 py-4 text-sm text-white/80 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  {SERVICES[s].name}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/kontakt#povprasevanje"
            className="mt-8 inline-flex rounded-full border border-white bg-white px-6 py-3 text-xs font-semibold tracking-[0.18em] text-black hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            POŠLJI POVPRAŠEVANJE
          </Link>
        </div>
      </section>
    </>
  );
}
