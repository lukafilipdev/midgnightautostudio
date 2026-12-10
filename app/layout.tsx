import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { ConsentBootstrap } from "./components/ConsentBootstrap";
import { JsonLd } from "./components/JsonLd";
import { BUSINESS_LOCATION, CONTACT, SITE_NAME, SITE_URL } from "./lib/site";
import { SERVICES, SERVICE_ORDER, servicePath } from "./lib/services";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const DEFAULT_TITLE = "PPF, car wrap in zatemnitev stekel | Midnight Auto Studio";
const DEFAULT_DESCRIPTION =
  "Premium zaščita in preobrazba vozil: PPF folija za lak, car wrap, zatemnitev stekel in detailing za BMW M, Audi RS in Porsche. 3D predogled pred montažo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Midnight Auto Studio",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "automotive",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // One URL per page; the EN/DE toggle is client-side on the same URL, so no
  // hreflang alternates are declared (pointing sl/en/de at the same URL sends
  // conflicting signals). Add them when /en and /de routes exist.
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "sl_SI",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
    apple: "/logo.webp",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const address = {
  "@type": "PostalAddress",
  addressCountry: BUSINESS_LOCATION.addressCountry,
  ...(BUSINESS_LOCATION.streetAddress ? { streetAddress: BUSINESS_LOCATION.streetAddress } : {}),
  ...(BUSINESS_LOCATION.addressLocality ? { addressLocality: BUSINESS_LOCATION.addressLocality } : {}),
  ...(BUSINESS_LOCATION.postalCode ? { postalCode: BUSINESS_LOCATION.postalCode } : {}),
};

/**
 * Site-wide entities. Pages reference them by @id (e.g. Service.provider →
 * #business) instead of repeating them. Only verified facts — see lib/site.ts.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.webp`,
      },
      email: CONTACT.email,
      telephone: CONTACT.phoneE164,
      sameAs: [CONTACT.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "sl-SI",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "AutomotiveBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/midnight-studio.webp`,
      logo: `${SITE_URL}/logo.webp`,
      email: CONTACT.email,
      telephone: CONTACT.phoneE164,
      priceRange: "€€€",
      address,
      ...(BUSINESS_LOCATION.openingHours ? { openingHours: BUSINESS_LOCATION.openingHours } : {}),
      ...(BUSINESS_LOCATION.mapsUrl ? { hasMap: BUSINESS_LOCATION.mapsUrl } : {}),
      areaServed: { "@type": "Country", name: "Slovenia" },
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      sameAs: [CONTACT.instagram],
      knowsAbout: [
        "Paint Protection Film",
        "Vehicle Wrap",
        "Window Tint",
        "Ceramic Coating",
        "Automotive Detailing",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Storitve",
        itemListElement: SERVICE_ORDER.map((slug) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: SERVICES[slug].schemaName,
            url: `${SITE_URL}${servicePath(slug)}`,
          },
        })),
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sl">
      <head>
        <ConsentBootstrap />
        <JsonLd data={jsonLd} />
      </head>
      <body className={montserrat.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
