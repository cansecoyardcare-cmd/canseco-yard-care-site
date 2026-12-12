/**
 * Public business facts already used on the site.
 * Do not add a street address, license numbers, prices, or review scores.
 * Jobber URLs stay empty until the owner sends them.
 */
export const BRAND = {
  name: "Canseco Yard Care LLC",
  tagline: "Yard Maintenance • Yard Construction • Reliable Local Service",
  phoneDisplay: "(503) 953-4276",
  phoneHref: "tel:+15039534276",
  phoneE164: "+1-503-953-4276",
  email: "info@cansecoyardcare.com",
  serviceArea: "Woodburn, Portland & surrounding Oregon cities",
  primaryCity: "Woodburn, OR",
  locality: "Woodburn",
  region: "OR",
  country: "US",
} as const;

export const HOURS = {
  daysLabel: "Monday–Saturday",
  timeLabel: "8:00 AM–6:00 PM",
  summary: "Monday–Saturday, 8:00 AM–6:00 PM",
  sunday: "Sunday: Closed",
  opens: "08:00",
  closes: "18:00",
  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ] as const,
} as const;

/** Cities named for the service area, in the order used across the site. */
export const SERVICE_CITIES = [
  "Portland",
  "Woodburn",
  "Happy Valley",
  "Beaverton",
  "Tualatin",
  "West Linn",
  "Sherwood",
  "Aurora",
  "Lake Oswego",
  "Clackamas",
] as const;

export const SERVICES = [
  {
    title: "Yard Maintenance",
    bullets: [
      "Weekly / bi-weekly mowing & edging",
      "Hedge & shrub trimming",
      "Seasonal cleanups",
      "Leaf removal & haul-away",
    ],
  },
  {
    title: "Garden & Landscape Care",
    bullets: [
      "Weeding & bed maintenance",
      "Mulch refresh & top dressing",
      "Planting & removals",
      "Low-maintenance landscape upgrades",
    ],
  },
  {
    title: "Yard Construction",
    bullets: [
      "Fences & gates",
      "Decks",
      "Paver walkways & patios",
      "Retaining walls (small–medium)",
      "Sod / Turf installation",
    ],
  },
] as const;

/** High-level services mirrored in structured data. Decks are listed on their own so they match the hero. */
export const SCHEMA_SERVICES = [
  "Yard Maintenance",
  "Garden & Landscape Care",
  "Yard Construction",
  "Decks",
  "Fences & gates",
  "Paver walkways & patios",
  "Retaining walls",
  "Sod / Turf installation",
] as const;

export const SEO = {
  title: "Landscaping in Woodburn & Portland | Canseco Yard Care LLC",
  description:
    "Landscaping, yard maintenance, fences, decks, and pavers for Woodburn, Portland, and surrounding Oregon cities. Free estimates. Call (503) 953-4276.",
} as const;

/**
 * Drop the owner's Jobber links here on the follow-up.
 * Leave both strings empty until those exact URLs arrive — do not invent them.
 *
 * - clientHubUrl: Jobber Client Hub. Shown in the header, mobile menu, and footer when set.
 * - workRequestUrl: Jobber Work Request link. Shown in the contact section when set.
 *   An embed snippet (not just a URL) belongs in #jobber-work-request on the contact section.
 */
export const JOBBER = {
  clientHubUrl: "",
  workRequestUrl: "",
} as const;

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export function getNavLinks(): NavLink[] {
  const links: NavLink[] = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Areas", href: "#areas" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  if (JOBBER.clientHubUrl) {
    links.push({
      label: "Client Hub",
      href: JOBBER.clientHubUrl,
      external: true,
    });
  }

  return links;
}

export function formatCityList(cities: readonly string[]): string {
  if (cities.length <= 1) return cities[0] ?? "";
  return `${cities.slice(0, -1).join(", ")}, and ${cities[cities.length - 1]}`;
}
