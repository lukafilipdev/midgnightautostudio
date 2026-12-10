import Link from "next/link";
import { CONTACT, SITE_NAME } from "../lib/site";
import { SERVICES, SERVICE_ORDER, servicePath } from "../lib/services";
import { MobileMenu } from "./MobileMenu";

const NAV_LABELS: Record<(typeof SERVICE_ORDER)[number], string> = {
  "ppf-zascitna-folija": "PPF",
  "car-wrap": "Car wrap",
  "zatemnitev-stekel": "Zatemnitev stekel",
  "detailing-keramicna-zascita": "Detailing",
};

const NAV = [
  ...SERVICE_ORDER.map((slug) => ({ href: servicePath(slug), label: NAV_LABELS[slug] })),
  { href: "/blog", label: "Blog" },
  { href: "/kontakt", label: "Kontakt" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm";

/**
 * Header for inner pages (services, blog, contact). Pure Server Component:
 * no client JS. The mobile menu is a native <details> element, so it works
 * without hydration and is keyboard accessible.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-[70] w-full border-b border-white/10 bg-black/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className={`text-[1rem] font-bold tracking-[0.24em] text-white transition-opacity hover:opacity-80 sm:text-lg ${focusRing}`}
          aria-label={`${SITE_NAME} – domača stran`}
        >
          MIDNIGHT
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-6 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`transition-colors hover:text-white ${focusRing}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/kontakt#povprasevanje"
            className={`inline-flex items-center justify-center rounded-full border border-white bg-white px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-black transition-colors hover:bg-white/90 sm:px-5 sm:text-xs ${focusRing}`}
          >
            POVPRAŠEVANJE
          </Link>

          <MobileMenu className="group relative lg:hidden">
            <summary
              className={`flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/20 text-white [&::-webkit-details-marker]:hidden ${focusRing}`}
              aria-label="Odpri meni"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
              </svg>
            </summary>
            <nav
              aria-label="Mobilna navigacija"
              className="absolute right-0 top-12 w-64 rounded-2xl border border-white/10 bg-black/95 p-2 shadow-2xl backdrop-blur-xl"
            >
              <ul>
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-xl px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white ${focusRing}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-white/10 pt-1">
                  <a
                    href={`tel:${CONTACT.phoneE164}`}
                    className={`block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/[0.06] ${focusRing}`}
                  >
                    Pokliči {CONTACT.phoneDisplay}
                  </a>
                </li>
              </ul>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

/** Crawlable footer with service, blog and contact links (shared by all pages). */
export function SiteLinksFooter({ className = "" }: { className?: string }) {
  return (
    <div className={`mx-auto grid max-w-5xl gap-10 text-left sm:grid-cols-3 ${className}`}>
      <div>
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/60">Storitve</p>
        <ul className="space-y-2.5 text-sm text-white/65">
          {SERVICE_ORDER.map((slug) => (
            <li key={slug}>
              <Link href={servicePath(slug)} className={`transition-colors hover:text-white ${focusRing}`}>
                {SERVICES[slug].name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/60">Studio</p>
        <ul className="space-y-2.5 text-sm text-white/65">
          <li><Link href="/" className={`hover:text-white ${focusRing}`}>Domov</Link></li>
          <li><Link href="/storitve" className={`hover:text-white ${focusRing}`}>Vse storitve</Link></li>
          <li><Link href="/blog" className={`hover:text-white ${focusRing}`}>Blog</Link></li>
          <li><Link href="/kontakt" className={`hover:text-white ${focusRing}`}>Kontakt in povpraševanje</Link></li>
        </ul>
      </div>
      <div>
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/60">Kontakt</p>
        <ul className="space-y-2.5 text-sm text-white/65">
          <li>
            <a href={`tel:${CONTACT.phoneE164}`} className={`hover:text-white ${focusRing}`}>
              {CONTACT.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} className={`break-all hover:text-white ${focusRing}`}>
              {CONTACT.email}
            </a>
          </li>
          <li>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className={`hover:text-white ${focusRing}`}>
              Instagram {CONTACT.instagramHandle}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-14 md:py-16">
      <SiteLinksFooter />
      <div className="mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-[11px] uppercase tracking-[0.14em] text-white/60">
        <p>{SITE_NAME} · Premium zaščita vozil</p>
        <nav aria-label="Pravno" className="flex gap-5">
          <Link href="/privacy" className={`hover:text-white/80 ${focusRing}`}>Zasebnost</Link>
          <Link href="/cookies" className={`hover:text-white/80 ${focusRing}`}>Piškotki</Link>
        </nav>
      </div>
    </footer>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Drobtinice" className="text-[11px] uppercase tracking-[0.18em] text-white/65">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className={`hover:text-white ${focusRing}`}>
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-white/70">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
