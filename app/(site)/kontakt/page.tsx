import Link from "next/link";
import { Breadcrumbs } from "../../components/SiteChrome";
import { JsonLd, breadcrumbLd } from "../../components/JsonLd";
import { pageMetadata } from "../../lib/seo";
import { CONTACT, SITE_URL, absoluteUrl } from "../../lib/site";
import { BOOKING_OPTIONS, SERVICES, SERVICE_ORDER, servicePath } from "../../lib/services";
import { ContactBooking } from "./ContactBooking";

export const metadata = pageMetadata({
  title: "Kontakt in povpraševanje",
  description:
    "Pošljite povpraševanje za PPF, car wrap, zatemnitev stekel ali detailing. Pokličite +386 40 813 855 ali pišite — odgovorimo v 24–48 urah.",
  path: "/kontakt",
});

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const requested = (await searchParams).storitev;
  const value = Array.isArray(requested) ? requested[0] : requested;
  const initialService = (BOOKING_OPTIONS as readonly string[]).includes(value ?? "") ? value! : "";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${absoluteUrl("/kontakt")}#webpage`,
          url: absoluteUrl("/kontakt"),
          name: "Kontakt – Midnight Auto Studio",
          about: { "@id": `${SITE_URL}/#business` },
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Domov", url: absoluteUrl("/") },
          { name: "Kontakt", url: absoluteUrl("/kontakt") },
        ])}
      />

      <section className="px-6 pb-6 pt-10 md:pt-14">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: "Domov", href: "/" }, { name: "Kontakt" }]} />
          <h1 className="mt-8 text-[28px] font-semibold leading-[1.15] md:text-[44px]">
            Kontakt in povpraševanje
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-[1.75] text-white/70 md:text-[15px]">
            Za PPF zaščitno folijo, car wrap, zatemnitev stekel ali detailing nam pošljite model vozila in
            želeno storitev. Delamo po dogovoru in odgovorimo v 24–48 urah.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            <li>
              <a
                href={`tel:${CONTACT.phoneE164}`}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] p-5 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Telefon</span>
                <span className="mt-2 text-base font-semibold">{CONTACT.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] p-5 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Email</span>
                <span className="mt-2 break-all text-[15px] font-semibold sm:text-base">{CONTACT.email}</span>
              </a>
            </li>
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] p-5 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Instagram</span>
                <span className="mt-2 text-base font-semibold">{CONTACT.instagramHandle}</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div id="povprasevanje" className="scroll-mt-20">
        <ContactBooking initialService={initialService} />
      </div>

      <section className="border-t border-white/[0.06] px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-lg font-semibold md:text-xl">Storitve</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {SERVICE_ORDER.map((slug) => (
              <li key={slug}>
                <Link
                  href={servicePath(slug)}
                  className="inline-flex rounded-full border border-white/[0.12] px-5 py-2.5 text-sm text-white/75 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  {SERVICES[slug].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
