import { AREA_ROUTES, areaHref, type AreaSlug } from "./routes";
import type { PageSection } from "./service-pages";

export type AreaPage = {
  slug: AreaSlug;
  href: string;
  city: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string;
  sections: readonly PageSection[];
  nearbySlugs: readonly AreaSlug[];
};

export const HUB_ONLY_AREAS: readonly { city: string; note: string }[] = [
  {
    city: "Aurora",
    note: "Aurora is just north of our Woodburn base. Put Aurora on the quote form and we will confirm we can schedule the visit. It does not have its own page.",
  },
  {
    city: "Lake Oswego",
    note: "Lake Oswego is on our service list between Portland and West Linn. Name it on the request. There is no separate city page.",
  },
  {
    city: "Clackamas",
    note: "Clackamas is listed with our service area, near Happy Valley and Milwaukie. Add a neighborhood or cross street so we can judge the drive from Woodburn.",
  },
  {
    city: "Milwaukie",
    note: "Milwaukie sits between Portland and the Clackamas area. It is on this list and does not have its own page. A quote request is how to ask about a property there.",
  },
];

const AREA_PAGE_CONTENT: Record<AreaSlug, Omit<AreaPage, "slug" | "href" | "city">> = {
  portland: {
    h1: "Yard care in Portland",
    metaTitle: "Yard Care in Portland, OR | Canseco Yard Care LLC",
    metaDescription:
      "Yard maintenance and construction for Portland homes, scheduled from our base in Woodburn. Fences, decks, pavers, cleanups, and mowing routes. Free estimates.",
    summary: "Maintenance routes and construction for Portland yards, scheduled from Woodburn.",
    intro:
      "We take Portland yards from our base in Woodburn. The services are the same ones listed on the homepage: maintenance routes, one-time cleanups, garden beds, fences and gates, decks, paver walkways and patios, and small to medium retaining walls.",
    sections: [
      {
        heading: "Portland lots are not one size",
        paragraphs: [
          "A narrow front lawn and a larger sloped lot need different plans. Photos usually tell us which you have. If the yard is gated, steep, or hard to reach from the street, say that in the request. We schedule a walkthrough when the photos are not enough to price the job.",
        ],
      },
      {
        heading: "Routes and projects stay separate",
        paragraphs: [
          "A mowing route and a construction project are quoted separately. You can ask for both in one request. We will split them in the estimate so a fence, a deck, or a walkway is not buried inside a weekly price.",
          "Hours for calls and visits are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday is closed. The start date goes in the written estimate. We do not promise a same-week start from this page.",
        ],
      },
    ],
    nearbySlugs: ["woodburn", "beaverton", "happy-valley"],
  },
  woodburn: {
    h1: "Yard care in Woodburn",
    metaTitle: "Yard Care in Woodburn, OR | Canseco Yard Care LLC",
    metaDescription:
      "Woodburn yard maintenance, cleanups, garden care, fences, decks, and pavers from Canseco Yard Care LLC, based in Woodburn. Free estimates. Monday–Saturday, 8–6.",
    summary: "Our home base. Maintenance routes are simplest to schedule here, and construction is quoted the same way.",
    intro:
      "Canseco Yard Care LLC is based in Woodburn, Oregon. Maintenance visits in town are the easiest jobs to place on a route. Fences, decks, pavers, cleanups, and garden work are quoted the same way they are for Portland and the other cities we serve.",
    sections: [
      {
        heading: "Work we quote in Woodburn",
        paragraphs: [
          "Weekly or bi-weekly mowing and edging, seasonal cleanups, bed care, cedar fences and gates, decks, paver walkways and patios, and small to medium retaining walls. Sod and turf installation can be quoted with construction work. Name it on the form if you want it. It does not have a separate page.",
        ],
      },
      {
        heading: "Aurora and other nearby stops",
        paragraphs: [
          "Aurora is a short trip north and is on our service list without its own page. Put Aurora in the city field if that is where the property is. We confirm scheduling before we promise a date. Hours are Monday through Saturday, 8:00 AM to 6:00 PM, and Sunday is closed.",
        ],
      },
    ],
    nearbySlugs: ["portland", "sherwood", "tualatin"],
  },
  "happy-valley": {
    h1: "Yard care in Happy Valley",
    metaTitle: "Yard Care in Happy Valley, OR | Canseco Yard Care LLC",
    metaDescription:
      "Lawn care, cleanups, and hardscape for Happy Valley homes. Canseco Yard Care LLC is based in Woodburn and confirms each job with a written estimate.",
    summary: "East-side visits for mowing, cleanups, beds, and hardscape, quoted from Woodburn.",
    intro:
      "Happy Valley is on the east side of the Portland metro, in Clackamas County. We drive there from Woodburn for maintenance and for project work. We do not assume a standard lot size. The estimate follows your photos and, when we need them, a walkthrough.",
    sections: [
      {
        heading: "What people ask for",
        paragraphs: [
          "Mowing routes, spring and fall cleanups, bed weeding and mulch, fences, and walkways are the requests that fit this page. A weekly mow, a one-time cleanup, and a new walkway can be one form or three. Tell us which you want so the estimate matches.",
        ],
      },
      {
        heading: "Scheduling from Woodburn",
        paragraphs: [
          "Happy Valley is not next door to our base, so visits are planned into the week rather than added at the last minute. The written estimate includes when we can start. We are open Monday through Saturday, 8:00 AM to 6:00 PM, and closed Sunday.",
        ],
      },
    ],
    nearbySlugs: ["portland", "west-linn", "woodburn"],
  },
  beaverton: {
    h1: "Yard care in Beaverton",
    metaTitle: "Yard Care in Beaverton, OR | Canseco Yard Care LLC",
    metaDescription:
      "Maintenance routes and yard construction for Beaverton properties. Canseco Yard Care LLC schedules visits from Woodburn and sends a written estimate before work starts.",
    summary: "West-side maintenance and construction, planned into a day from our Woodburn base.",
    intro:
      "Beaverton is in Washington County, west of Portland. We serve it from Woodburn, so a Beaverton visit is planned into a day instead of treated as a quick extra stop. Maintenance, cleanups, garden care, fences, decks, pavers, and small to medium walls are all available. Each one is described on its own service page.",
    sections: [
      {
        heading: "What to put on the form",
        paragraphs: [
          "The service, the city, and a few photos are enough to open an estimate. Mention dogs in the yard so the crew is not surprised. Share a gate code only if you are comfortable putting it in the request. You can also wait until a visit is actually scheduled.",
        ],
      },
      {
        heading: "Timing",
        paragraphs: [
          "Because the drive from Woodburn is a real part of the day, we put the start window in the estimate instead of implying we can be there the next morning. Hours are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday is closed.",
        ],
      },
    ],
    nearbySlugs: ["portland", "tualatin", "sherwood"],
  },
  tualatin: {
    h1: "Yard care in Tualatin",
    metaTitle: "Yard Care in Tualatin, OR | Canseco Yard Care LLC",
    metaDescription:
      "Mowing, cleanups, fences, and pavers for Tualatin yards. Canseco Yard Care LLC is based in Woodburn. Hours are Monday–Saturday, 8:00 AM–6:00 PM.",
    summary: "South-metro mowing, cleanups, fences, and pavers, with neighborhood rules only if you send them.",
    intro:
      "Tualatin is south of Portland, near Sherwood and Lake Oswego. Sherwood has its own page. Lake Oswego is on our service list without a separate page. We quote Tualatin properties from Woodburn using the same services as the rest of the area.",
    sections: [
      {
        heading: "If your neighborhood has rules",
        paragraphs: [
          "Some properties come with rules about fence height, materials, or how the front yard should look. If that applies to you, add it to the request and we will follow what you send. We do not contact an association on our own, and we will not guess at a rule from the house next door.",
        ],
      },
      {
        heading: "Mowing versus a cleanup",
        paragraphs: [
          "Weekly and bi-weekly mowing are both available. A one-time cleanup is a separate visit and is the better first step when the yard is overgrown. We will tell you which approach fits after we see the photos. Hours are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday is closed.",
        ],
      },
    ],
    nearbySlugs: ["sherwood", "west-linn", "beaverton"],
  },
  "west-linn": {
    h1: "Yard care in West Linn",
    metaTitle: "Yard Care in West Linn, OR | Canseco Yard Care LLC",
    metaDescription:
      "Yard care and small to medium retaining walls for West Linn properties, plus fences, decks, and pavers. Estimates from Canseco Yard Care LLC in Woodburn.",
    summary: "Clackamas County visits, including small to medium walls where a yard actually slopes.",
    intro:
      "West Linn is in Clackamas County, along the Willamette, south of Lake Oswego. We include it with Tualatin and Portland in the service area. Some yards here are flat and some are not. The photos decide whether a retaining wall is even part of the conversation.",
    sections: [
      {
        heading: "Slopes and walls",
        paragraphs: [
          "If you are asking about a wall or about leveling, send photos from above the slope and from below it. Describe the change in height as you see it, and say what you want the flat area for. We build small to medium walls. If a wall needs an engineer, we will tell you and we will not force it into this scope.",
        ],
      },
      {
        heading: "The rest of the yard",
        paragraphs: [
          "Mowing, cleanups, garden beds, fences, decks, and pavers are available whether or not a wall is involved. Quote them on the same form if they belong to one project, and we will separate the lines in the estimate. Hours are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday is closed.",
        ],
      },
    ],
    nearbySlugs: ["tualatin", "happy-valley", "portland"],
  },
  sherwood: {
    h1: "Yard care in Sherwood",
    metaTitle: "Yard Care in Sherwood, OR | Canseco Yard Care LLC",
    metaDescription:
      "Sherwood lawn routes, seasonal cleanups, and yard construction from Canseco Yard Care LLC in Woodburn. Free estimates. Sunday is closed.",
    summary: "South of Tualatin, close enough to Woodburn for routes and for construction quotes.",
    intro:
      "Sherwood is in Washington County, south of Tualatin, and it is one of the cities already named on our homepage. Maintenance routes, seasonal cleanups, garden care, and construction — fences, decks, pavers, and small to medium walls — are all available. We are based in Woodburn.",
    sections: [
      {
        heading: "Asking for an estimate",
        paragraphs: [
          "Use the quote form and name the work. If you need more than one service, describe each part. A written estimate and a timeline come back before we schedule anything. Green-waste haul-away can be part of that estimate when you want debris to leave the property.",
        ],
      },
      {
        heading: "Hours",
        paragraphs: [
          "We are open Monday through Saturday, 8:00 AM to 6:00 PM, and closed Sunday. Sherwood visits follow that schedule. If your property is in Tualatin or Beaverton instead, those cities have their own pages with the same hours and the same way to request a quote.",
        ],
      },
    ],
    nearbySlugs: ["tualatin", "beaverton", "woodburn"],
  },
};

export const AREA_PAGES: AreaPage[] = AREA_ROUTES.map((route) => {
  const content = AREA_PAGE_CONTENT[route.slug];
  return {
    ...content,
    slug: route.slug,
    city: route.city,
    href: areaHref(route.slug),
  };
});

export function getAreaPage(slug: string): AreaPage | undefined {
  return AREA_PAGES.find((page) => page.slug === slug);
}

export function nearbyAreas(page: AreaPage): AreaPage[] {
  return page.nearbySlugs
    .map((slug) => getAreaPage(slug))
    .filter((area): area is AreaPage => Boolean(area));
}
