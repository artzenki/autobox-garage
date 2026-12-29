import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { en } from "@/data/translations/en";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  keywords: [
    "Autobox Garage",
    "Auto repair Gostivar",
    "3D tire alignment Gostivar",
    "Hunter Engineering 3D alignment",
    "Car towing Gostivar",
    "DPF cleaning Gostivar",
    "OBD diagnostics Gostivar",
    "Auto servis Gostivar",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["sq_AL", "mk_MK", "tr_TR"],
    siteName: GARAGE_CONFIG.name,
    title: en.meta.title,
    description: en.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const autoRepairJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: GARAGE_CONFIG.name,
  description: en.meta.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: GARAGE_CONFIG.address.street,
    addressLocality: GARAGE_CONFIG.address.city,
    postalCode: GARAGE_CONFIG.address.postalCode,
    addressCountry: GARAGE_CONFIG.countryCode,
  },
  hasMap: GARAGE_CONFIG.links.googleMaps,
  sameAs: [GARAGE_CONFIG.links.facebook],
  telephone: GARAGE_CONFIG.contact.phoneDisplay,
  areaServed: {
    "@type": "City",
    name: GARAGE_CONFIG.city,
  },
  makesOffer: en.services.items.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.shortDescription,
    },
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(autoRepairJsonLd),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-concrete text-foreground">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
