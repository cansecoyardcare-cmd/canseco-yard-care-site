import type { Metadata } from "next";
import { ALL_SERVICE_CITIES, BRAND, HOURS, SCHEMA_SERVICES, SEO, SOCIAL_LINKS } from "./site";

/**
 * Production site. www.cansecoyardcare.com already serves this project
 * (the apex host redirects there). Override with NEXT_PUBLIC_SITE_URL if needed.
 */
export const PRODUCTION_SITE_URL = "https://www.cansecoyardcare.com";

/** English homepage and Spanish landing page. Other URLs are English-only. */
export const HREFLANG = {
  en: "/",
  es: "/es",
} as const;

const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Canseco Yard Care LLC — landscaping in Woodburn, Portland, and surrounding Oregon cities",
} as const;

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

  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return withHttps(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  }

  return PRODUCTION_SITE_URL;
}

export function pageMetadata({
  title,
  description,
  path,
  locale = "en_US",
  languages,
  imageAlt,
}: {
  title: string;
  description: string;
  path: string;
  locale?: string;
  languages?: Record<string, string>;
  imageAlt?: string;
}): Metadata {
  const image = imageAlt ? { ...OG_IMAGE, alt: imageAlt } : OG_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "website",
      locale,
      url: path,
      siteName: BRAND.name,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

export function areaServedJsonLd(cities: readonly string[] = ALL_SERVICE_CITIES) {
  return cities.map((city) => ({
    "@type": "City",
    name: city,
    containedInPlace: {
      "@type": "State",
      name: "Oregon",
    },
  }));
}

export function openingHoursJsonLd() {
  return [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...HOURS.days],
      opens: HOURS.opens,
      closes: HOURS.closes,
    },
  ];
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
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    address: {
      "@type": "PostalAddress",
      addressLocality: BRAND.locality,
      addressRegion: BRAND.region,
      addressCountry: BRAND.country,
    },
    areaServed: [
      ...areaServedJsonLd(),
      {
        "@type": "State",
        name: "Oregon",
      },
    ],
    openingHoursSpecification: openingHoursJsonLd(),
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

export function breadcrumbJsonLd(siteUrl: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function serviceJsonLd(
  siteUrl: string,
  service: { name: string; description: string; path: string; cities?: readonly string[] },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${siteUrl}${service.path}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: areaServedJsonLd(service.cities),
    hoursAvailable: openingHoursJsonLd(),
  };
}

export function itemListJsonLd(siteUrl: string, name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${siteUrl}${item.path}`,
    })),
  };
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
