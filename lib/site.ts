/**
 * Public business facts already used on the site.
 * Do not add a street address, an Oregon LCB number, prices, or review scores.
 * The only license number that may be published is the verified Oregon CCB below.
 * Do not advertise irrigation repair or new tree and landscape planting.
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

/**
 * Oregon CCB license verified active for Canseco Yard Care LLC
 * (Residential General Contractor). Do not add an LCB number.
 */
export const CCB = {
  number: "221313",
  label: "Oregon CCB #221313",
  href: "https://search.ccb.state.or.us/search/search_result.aspx?id=221313",
} as const;

export const LICENSE_TRUST = {
  en: "Licensed, Bonded & Insured",
  es: "Con licencia, fianza y seguro",
} as const;

export const HOURS = {
  daysLabel: "Monday–Saturday",
  timeLabel: "8:00 AM–6:00 PM",
  /** Spaced clock times for the hero and contact schedule. Same hours as timeLabel. */
  timeDisplay: "8:00 AM – 6:00 PM",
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
  display: {
    en: { heading: "Hours", days: "Mon–Sat", closedDay: "Sun", closed: "Closed" },
    es: { heading: "Horario", days: "Lun–Sáb", closedDay: "Dom", closed: "Cerrado" },
  },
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

/** Listed on /areas. No dedicated page. Aurora, Lake Oswego, and Clackamas are already in SERVICE_CITIES. */
export const MORE_SERVICE_CITIES = ["Milwaukie"] as const;

export const ALL_SERVICE_CITIES = [...SERVICE_CITIES, ...MORE_SERVICE_CITIES] as const;

/**
 * Profiles from the business Linktree (linktr.ee/cansecoyardcare), which links
 * to cansecoyardcare.com and uses the company logo. Facebook resolves to the
 * page with this phone and email. Do not add any other social URL.
 */
export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61588535803405",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/cansecoyardcare_llc",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@canseco.yard.care.llc",
  },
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
 * Jobber links the owner sent. Do not replace these with guessed URLs.
 * Client Hub is a header/mobile/footer button, not a center-nav item.
 */
export const JOBBER = {
  clientHubUrl:
    "https://clienthub.getjobber.com/client_hubs/3047a571-cc89-414e-9413-5c8c7bdc0dbb/login/new?source=share_login",
  workRequestUrl:
    "https://clienthub.getjobber.com/hubs/3047a571-cc89-414e-9413-5c8c7bdc0dbb/public/requests/5413436/new",
  containerId: "3047a571-cc89-414e-9413-5c8c7bdc0dbb-5413436",
  stylesheetHref: "https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css",
  scriptSrc: "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/3047a571-cc89-414e-9413-5c8c7bdc0dbb/public/work_request/embedded_work_request_form?form_id=5413436",
} as const;

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export function getNavLinks(): NavLink[] {
  return [
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/#projects" },
    { label: "Areas", href: "/areas" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ];
}

export function formatCityList(cities: readonly string[]): string {
  if (cities.length <= 1) return cities[0] ?? "";
  return `${cities.slice(0, -1).join(", ")}, and ${cities[cities.length - 1]}`;
}
