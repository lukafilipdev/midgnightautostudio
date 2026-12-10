import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { CookieConsent } from "../components/CookieConsent";
import { Analytics } from "../components/Analytics";

/**
 * Shared shell for inner pages (services, blog, contact). The route group
 * `(site)` does not affect URLs.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#vsebina"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Preskoči na vsebino
      </a>
      <SiteHeader />
      <main id="vsebina">{children}</main>
      <SiteFooter />
      <CookieConsent lang="sl" />
      <Analytics />
    </div>
  );
}
