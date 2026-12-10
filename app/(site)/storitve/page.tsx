import Link from "next/link";
import { Breadcrumbs } from "../../components/SiteChrome";
import { JsonLd, breadcrumbLd } from "../../components/JsonLd";
import { pageMetadata } from "../../lib/seo";
import { absoluteUrl } from "../../lib/site";
import { SERVICES, SERVICE_ORDER, servicePath } from "../../lib/services";

export const metadata = pageMetadata({
  title: "Vse storitve: PPF, car wrap in detailing",
  description:
    "Storitve Midnight Auto Studio: PPF zaščitna folija za lak, car wrap, zatemnitev stekel s tonirno folijo ter detailing in keramična zaščita za premium vozila.",
  path: "/storitve",
});

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Domov", url: absoluteUrl("/") },
          { name: "Storitve", url: absoluteUrl("/storitve") },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: SERVICE_ORDER.map((slug, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: SERVICES[slug].name,
            url: absoluteUrl(servicePath(slug)),
          })),
        }}
      />

      <section className="px-6 pb-20 pt-10 md:pt-14">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs items={[{ name: "Domov", href: "/" }, { name: "Storitve" }]} />
          <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-white/60 md:text-xs">OFFER</p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.15] md:text-[44px]">
            Storitve zaščite in preobrazbe vozil
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-[1.75] text-white/70 md:text-[15px]">
            Fokusirano. Butično. Za premium vozila — PPF zaščitna folija, car wrap, zatemnitev stekel in
            detailing, s 3D predogledom pred montažo.
          </p>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {SERVICE_ORDER.map((slug, i) => {
              const s = SERVICES[slug];
              return (
                <li key={slug}>
                  <Link
                    href={servicePath(slug)}
                    className="group flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    <span className="text-[10px] tracking-[0.3em] text-white/55">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-2 text-lg font-semibold md:text-xl">{s.name}</h2>
                    <p className="mt-2 flex-1 text-sm leading-[1.6] text-white/65">{s.lead}</p>
                    <span className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 group-hover:text-white">
                      Več o storitvi →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
