/** Dedicated pages only. Hub-only cities stay in lib/site.ts and on /areas. */
export const SERVICE_ROUTES = [
  { slug: "yard-maintenance", label: "Yard Maintenance" },
  { slug: "yard-cleanup", label: "Yard Cleanup" },
  { slug: "garden-maintenance", label: "Garden Maintenance" },
  { slug: "decks", label: "Decks" },
  { slug: "fences-and-gates", label: "Fences & Gates" },
  { slug: "pavers-and-walkways", label: "Pavers & Walkways" },
  { slug: "retaining-walls", label: "Retaining Walls" },
] as const;

export const AREA_ROUTES = [
  { slug: "portland", city: "Portland" },
  { slug: "woodburn", city: "Woodburn" },
  { slug: "happy-valley", city: "Happy Valley" },
  { slug: "beaverton", city: "Beaverton" },
  { slug: "tualatin", city: "Tualatin" },
  { slug: "west-linn", city: "West Linn" },
  { slug: "sherwood", city: "Sherwood" },
] as const;

export type ServiceSlug = (typeof SERVICE_ROUTES)[number]["slug"];
export type AreaSlug = (typeof AREA_ROUTES)[number]["slug"];

export function serviceHref(slug: ServiceSlug): string {
  return `/services/${slug}`;
}

export function areaHref(slug: AreaSlug): string {
  return `/areas/${slug}`;
}

export function cityPageHref(city: string): string {
  const match = AREA_ROUTES.find((area) => area.city === city);
  return match ? areaHref(match.slug) : "/areas#more-cities";
}

/** Paths for the sitemap. Home, Spanish landing page, hubs, and every dedicated service and city page. */
export function indexablePaths(): string[] {
  return [
    "/",
    "/es",
    "/services",
    "/areas",
    ...SERVICE_ROUTES.map((route) => serviceHref(route.slug)),
    ...AREA_ROUTES.map((route) => areaHref(route.slug)),
  ];
}
