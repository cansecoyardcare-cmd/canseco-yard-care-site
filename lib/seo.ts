import {
  BRAND,
  HOURS,
  SCHEMA_SERVICES,
  SEO,
  SERVICE_CITIES,
} from "./site";

/**
 * Production site. www.cansecoyardcare.com already serves this project
 * (the apex host redirects there). Override with NEXT_PUBLIC_SITE_URL if needed.
 */
export const PRODUCTION_SITE_URL = "https://www.cansecoyardcare.com";

function withHttps(hostOrUrl: string): string {
  const trimmed = hostOrUrl.trim().replace(/\/$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/** Absolute origin for metadata, sitemap, and JSON-LD on this deployment. */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return withHttps(configured);

  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return withHttps(process.env.VERCEL_URL);
  }

  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return withHttps(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  }

  return PRODUCTION_SITE_URL;
}

/**
 * Service-area business. No street address and no review markup.
 * Hours are Monday–Saturday 08:00–18:00 only.
 */
export function businessJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["LandscapingBusiness", "HomeAndConstructionBusiness"],
    "@id": `${siteUrl}/#business`,
    name: BRAND.name,
    description: SEO.description,
    url: siteUrl,
    telephone: BRAND.phoneE164,
    email: BRAND.email,
    image: `${siteUrl}/og.png`,
    logo: `${siteUrl}/logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: BRAND.locality,
      addressRegion: BRAND.region,
      addressCountry: BRAND.country,
    },
    areaServed: [
      ...SERVICE_CITIES.map((city) => ({
        "@type": "City",
        name: city,
        containedInPlace: {
          "@type": "State",
          name: "Oregon",
        },
      })),
      {
        "@type": "State",
        name: "Oregon",
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...HOURS.days],
        opens: HOURS.opens,
        closes: HOURS.closes,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Landscaping and yard care",
      itemListElement: SCHEMA_SERVICES.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
        },
      })),
    },
  };
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
