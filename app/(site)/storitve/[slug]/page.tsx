import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "../../../components/SiteChrome";
import { JsonLd, breadcrumbLd } from "../../../components/JsonLd";
import { pageMetadata } from "../../../lib/seo";
import { CONTACT, SITE_URL, absoluteUrl } from "../../../lib/site";
import {
  PROCESS_STEPS,
  SERVICES,
  SERVICE_ORDER,
  type ServiceSlug,
  servicePath,
} from "../../../lib/services";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_ORDER.map((slug) => ({ slug }));
}

function getService(slug: string) {
  return (SERVICE_ORDER as string[]).includes(slug) ? SERVICES[slug as ServiceSlug] : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: servicePath(service.slug),
  });
}

const sectionTitle = "text-xl font-semibold tracking-[0.02em] md:text-2xl";
const body = "text-sm leading-[1.75] text-white/70 md:text-[15px]";
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40";

export default async function ServicePage({ params }: { params: Params }) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const url = absoluteUrl(servicePath(service.slug));
  const inquiryHref = `/kontakt?storitev=${encodeURIComponent(service.bookingOption)}#povprasevanje`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: service.schemaName,
          alternateName: service.name,
          serviceType: service.schemaName,
          description: service.metaDescription,
          url,
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: { "@type": "Country", name: "Slovenia" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Domov", url: absoluteUrl("/") },
          { name: "Storitve", url: absoluteUrl("/storitve") },
          { name: service.name, url },
        ])}
      />

      {/* Hero */}
      <section className="px-6 pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
          <div>
            <Breadcrumbs
              items={[
                { name: "Domov", href: "/" },
                { name: "Storitve", href: "/storitve" },
                { name: service.name },
              ]}
            />
            <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-white/60 md:text-xs">
              {service.kicker}
            </p>
            <h1 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.01em] md:text-[44px]">
              {service.h1}
            </h1>
            <p className={`mt-5 max-w-xl ${body}`}>{service.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={inquiryHref}
                className={`inline-flex h-[50px] items-center justify-center rounded-full border-2 border-white bg-white px-8 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-white/90 ${focusRing}`}
              >
                Pošlji povpraševanje
              </Link>
              <a
                href={`tel:${CONTACT.phoneE164}`}
                className={`inline-flex h-[50px] items-center justify-center rounded-full border-2 border-white/30 px-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/90 transition-colors hover:border-white/60 ${focusRing}`}
              >
                Pokliči {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {service.image && (
            <div
              className="relative w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-neutral-950"
              style={{ aspectRatio: `${Math.max(service.image.width / service.image.height, 1)}` }}
            >
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-16 px-6 pb-20 md:space-y-20">
        <section aria-labelledby="kaj-je">
          <h2 id="kaj-je" className={sectionTitle}>{service.whatIs.title}</h2>
          <div className="mt-5 space-y-4">
            {service.whatIs.paragraphs.map((p, i) => (
              <p key={i} className={body}>{p}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="prednosti">
          <h2 id="prednosti" className={sectionTitle}>{service.benefits.title}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.benefits.items.map((b) => (
              <li key={b.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                <h3 className="text-[15px] font-semibold text-white/90">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-white/65">{b.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="za-koga">
          <h2 id="za-koga" className={sectionTitle}>{service.forWhom.title}</h2>
          <div className="mt-5 space-y-4">
            {service.forWhom.paragraphs.map((p, i) => (
              <p key={i} className={body}>{p}</p>
            ))}
          </div>
        </section>

        {service.options && (
          <section aria-labelledby="moznosti">
            <h2 id="moznosti" className={sectionTitle}>{service.options.title}</h2>
            {service.options.intro && <p className={`mt-3 ${body}`}>{service.options.intro}</p>}
            <ul className="mt-6 divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {service.options.items.map((o) => (
                <li key={o.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-[15px] font-semibold text-white/90">{o.name}</h3>
                    <p className="mt-1 text-sm text-white/60">{o.detail}</p>
                  </div>
                  {o.price && <p className="shrink-0 text-sm font-semibold tracking-wide text-white">{o.price}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="postopek">
          <h2 id="postopek" className={sectionTitle}>Kako poteka projekt</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {PROCESS_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/[0.08] p-5">
                <p className="text-[10px] tracking-[0.3em] text-white/55">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[15px] font-semibold text-white/90">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-white/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="vprasanja">
          <h2 id="vprasanja" className={sectionTitle}>Pogosta vprašanja</h2>
          <div className="mt-6 divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {service.faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-[15px] font-medium text-white/90 [&::-webkit-details-marker]:hidden ${focusRing}`}>
                  <h3>{f.q}</h3>
                  <span aria-hidden="true" className="text-white/50 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className={`mt-3 ${body}`}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="povezane">
          <h2 id="povezane" className={sectionTitle}>Povezane storitve</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {service.related.map((slug) => (
              <li key={slug}>
                <Link
                  href={servicePath(slug)}
                  className={`flex h-full items-center justify-between rounded-2xl border border-white/[0.08] px-5 py-4 text-sm text-white/80 transition-colors hover:border-white/25 hover:text-white ${focusRing}`}
                >
                  {SERVICES[slug].name}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={`mt-6 ${body}`}>
            Več nasvetov o zaščiti in negi vozila najdete na našem{" "}
            <Link href="/blog" className="underline underline-offset-4 hover:text-white">blogu</Link>.
          </p>
        </section>

        <section className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 text-center md:p-12" aria-labelledby="cta">
          <h2 id="cta" className="text-xl font-semibold md:text-2xl">Zasebni posvet</h2>
          <p className={`mx-auto mt-3 max-w-lg ${body}`}>
            Povejte nam, kaj vozite in kakšen standard pričakujete. Odgovorimo v 24–48 urah.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={inquiryHref}
              className={`inline-flex h-[50px] items-center justify-center rounded-full border-2 border-white bg-white px-8 text-[11px] font-bold uppercase tracking-[0.2em] text-black hover:bg-white/90 ${focusRing}`}
            >
              Pošlji povpraševanje
            </Link>
            <a
              href={`mailto:${CONTACT.email}`}
              className={`inline-flex h-[50px] items-center justify-center rounded-full border-2 border-white/30 px-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/90 hover:border-white/60 ${focusRing}`}
            >
              Pišite nam
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
