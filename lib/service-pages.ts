import { SERVICE_ROUTES, serviceHref, type ServiceSlug } from "./routes";

export type PageSection = {
  heading: string;
  paragraphs: string[];
};

export type ServicePage = {
  slug: ServiceSlug;
  href: string;
  name: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string;
  includes: readonly string[];
  sections: readonly PageSection[];
  relatedSlugs: readonly ServiceSlug[];
};

const SERVICE_PAGE_CONTENT: Record<ServiceSlug, Omit<ServicePage, "slug" | "href">> = {
  "yard-maintenance": {
    name: "Yard Maintenance",
    navLabel: "Yard Maintenance",
    h1: "Yard maintenance",
    metaTitle: "Yard Maintenance | Canseco Yard Care LLC",
    metaDescription:
      "Weekly or bi-weekly mowing, edging, trimming, and leaf haul-away from Canseco Yard Care LLC in Woodburn, OR. Free estimates for Portland and nearby cities.",
    summary:
      "Recurring mowing, edging, trimming, and leaf haul-away on a weekly or bi-weekly route.",
    intro:
      "Yard maintenance is the recurring work that keeps a lawn and its edges in shape between bigger projects. Canseco Yard Care LLC is based in Woodburn and schedules routes across Portland and the other cities on our service list. The visit is quoted for your property. This page does not list prices.",
    includes: [
      "Weekly / bi-weekly mowing & edging",
      "Hedge & shrub trimming",
      "Leaf removal & haul-away",
    ],
    sections: [
      {
        heading: "What a visit covers",
        paragraphs: [
          "A maintenance visit follows the list on our homepage: mowing and edging, hedge and shrub trimming, and leaf removal with haul-away when leaves are part of the job. It is steady upkeep, not a rescue of a yard that has been left for a season. That reset is a yard cleanup, and it can be booked before a route starts.",
          "Seasonal cleanups sit next to maintenance on the homepage because many yards need both. They are quoted as their own visit when the work is more than a regular mow.",
        ],
      },
      {
        heading: "Weekly or bi-weekly",
        paragraphs: [
          "Both schedules are available. The one that fits depends on the size of the lawn, how fast it grows, and the time of year. After you describe the property, we will suggest a frequency. You are not asked to pick a package from this page.",
        ],
      },
      {
        heading: "What to send with the request",
        paragraphs: [
          "Tell us the city, whether you are thinking weekly or bi-weekly, and send a few photos of the lawn, the edges, and any hedges. Mention gates, dogs, sprinklers, or a slope. If clippings or leaves need to leave the property, say so. Haul-away can be included in the estimate.",
        ],
      },
    ],
    relatedSlugs: ["yard-cleanup", "garden-maintenance"],
  },
  "yard-cleanup": {
    name: "Yard Cleanup",
    navLabel: "Yard Cleanup",
    h1: "Yard cleanup",
    metaTitle: "Yard Cleanup | Canseco Yard Care LLC",
    metaDescription:
      "One-time seasonal yard cleanups with green-waste haul-away. Canseco Yard Care LLC serves Woodburn, Portland, and nearby Oregon cities. Request a free estimate.",
    summary: "A one-time seasonal cleanup with green-waste haul-away, separate from a mowing route.",
    intro:
      "A yard cleanup is a single visit for a property that needs more than mowing: seasonal leaves, overgrown edges, or beds that have gotten ahead of a normal route. It is listed with our maintenance work and with the project types on the homepage. The estimate is written for that visit.",
    includes: [
      "Seasonal cleanups",
      "Leaf removal & haul-away",
      "Green waste and job debris included in the estimate when you want it hauled",
    ],
    sections: [
      {
        heading: "When a cleanup is the right visit",
        paragraphs: [
          "People book a cleanup before guests, before selling, or before starting a maintenance route. If the grass is only a week past due, a regular maintenance visit is usually enough. If you are looking at a season of leaves or growth, say that in the request so we do not price it as a routine mow.",
        ],
      },
      {
        heading: "Haul-away",
        paragraphs: [
          "Green waste and job debris can be hauled away and included in the estimate. Tell us if something should stay, such as a brush pile you want to keep or plants you are not ready to remove. We would rather leave those than guess.",
        ],
      },
      {
        heading: "After the yard is cleared",
        paragraphs: [
          "A cleanup does not automatically become a weekly route. If you want the yard kept up afterward, ask for a maintenance quote in the same request. We will separate the one-time work from the ongoing schedule so each part is clear.",
        ],
      },
    ],
    relatedSlugs: ["yard-maintenance", "garden-maintenance"],
  },
  "garden-maintenance": {
    name: "Garden Maintenance",
    navLabel: "Garden Maintenance",
    h1: "Garden maintenance",
    metaTitle: "Garden Maintenance | Canseco Yard Care LLC",
    metaDescription:
      "Weeding, mulch, planting, and bed care for home gardens. Canseco Yard Care LLC is based in Woodburn and works across Portland and nearby Oregon cities.",
    summary:
      "Bed weeding, mulch, planting, and removals. The homepage lists this as garden and landscape care.",
    intro:
      "Garden maintenance is the bed work on our homepage, where it is called garden and landscape care. It covers weeding, mulch, planting, and removals. It is separate from mowing. A property can use one service, the other, or both, and the estimate will say which is which.",
    includes: [
      "Weeding & bed maintenance",
      "Mulch refresh & top dressing",
      "Planting & removals",
      "Low-maintenance landscape upgrades",
    ],
    sections: [
      {
        heading: "Beds, not the lawn",
        paragraphs: [
          "This visit is for planting beds and the shrubs in them. Edging along a bed can be part of the work when we are already there. A full lawn route is yard maintenance. If you need both, request both and we will not fold the lawn into the garden price without saying so.",
        ],
      },
      {
        heading: "Simpler beds",
        paragraphs: [
          "The homepage includes low-maintenance landscape upgrades. That means we can talk through a bed that has become more work than you want. We do that after seeing it. This page does not list plant varieties, and it is not a design package.",
        ],
      },
      {
        heading: "What to send",
        paragraphs: [
          "Photos of the beds help more than a plant list. Note what you want removed, what you want kept, and whether you want mulch. If irrigation runs through the bed, mention it so we can work around the lines.",
        ],
      },
    ],
    relatedSlugs: ["yard-maintenance", "yard-cleanup"],
  },
  decks: {
    name: "Deck construction",
    navLabel: "Decks",
    h1: "Decks",
    metaTitle: "Deck Construction | Canseco Yard Care LLC",
    metaDescription:
      "Deck construction for homes in Woodburn, Portland, and nearby Oregon cities. Canseco Yard Care LLC confirms scope, materials, and timing in a written estimate.",
    summary: "Deck construction, with materials and size confirmed in a written estimate.",
    intro:
      "Decks are part of our yard construction work, next to fences, pavers, and small to medium retaining walls. We build the deck described in the estimate. Materials, size, and timing are not published here, because they depend on the yard and on what you want the deck to do.",
    includes: ["Deck construction"],
    sections: [
      {
        heading: "How a deck estimate starts",
        paragraphs: [
          "Tell us how you plan to use the deck and the rough size you have in mind. Photos of the area, the door or stair it should meet, and anything in the way — a meter, a hose bib, a slope — are enough to start. Rails, stairs, and the material are written into the estimate after we understand the site.",
          "We do not list brands or a price per square foot on this page. If a material you want is not something we will install, we will say that in the estimate rather than substitute it quietly.",
        ],
      },
      {
        heading: "Rules that apply to your property",
        paragraphs: [
          "Some neighborhoods limit height, material, or where a deck can sit. If that applies to you, add it to the request. We follow what you send. We do not contact an association or a city permit office unless that is part of the scope you ask us to include, and we will not assume it is.",
        ],
      },
      {
        heading: "When work starts",
        paragraphs: [
          "Nothing is scheduled until you have a written estimate and you approve it. The estimate includes the timeline we can actually meet. Hours for questions and visits are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday is closed.",
        ],
      },
    ],
    relatedSlugs: ["fences-and-gates", "pavers-and-walkways", "retaining-walls"],
  },
  "fences-and-gates": {
    name: "Fences & gates",
    navLabel: "Fences & Gates",
    h1: "Fences and gates",
    metaTitle: "Fences & Gates | Canseco Yard Care LLC",
    metaDescription:
      "Cedar fences, gates, repairs, and replacements in Woodburn, Portland, and nearby Oregon cities. Free estimates from Canseco Yard Care LLC. Monday–Saturday, 8–6.",
    summary: "Cedar fences, gates, repairs, and replacements, quoted from photos and a site look.",
    intro:
      "Fences and gates are on our construction list, and the project notes on the homepage call out cedar fences, repairs, and replacements. A gate can be part of a new run or a repair by itself. Length, height, and the number of gates are confirmed before the estimate is final.",
    includes: ["Fences & gates", "Cedar fences, repairs, and replacements"],
    sections: [
      {
        heading: "New work and repairs",
        paragraphs: [
          "Say whether you need a new fence, a replacement, or a repair. A leaning panel and a full property line are different jobs, and the estimate should not treat them as the same. Photos of the existing fence, if there is one, save a round of questions.",
        ],
      },
      {
        heading: "What to include",
        paragraphs: [
          "An approximate length, the number of gates, and the height if you already know it. We measure on site before the written estimate. If a gate needs to match a slope or meet a driveway, point that out in the photos.",
        ],
      },
      {
        heading: "Property lines",
        paragraphs: [
          "Please confirm the property line before we build. We place the fence where you direct us. If you have a survey, attach it to the request or have it ready for the walkthrough. We do not decide a boundary from a satellite photo.",
        ],
      },
    ],
    relatedSlugs: ["decks", "pavers-and-walkways", "retaining-walls"],
  },
  "pavers-and-walkways": {
    name: "Pavers & walkways",
    navLabel: "Pavers & Walkways",
    h1: "Pavers and walkways",
    metaTitle: "Pavers & Walkways | Canseco Yard Care LLC",
    metaDescription:
      "Paver walkways, patios, and landing pads for homes in Woodburn, Portland, and nearby Oregon cities. Request a written estimate from Canseco Yard Care LLC.",
    summary: "Paver walkways, patios, and landing pads. The estimate covers removal, access, and the new surface.",
    intro:
      "Paver work on our project list is walkways, patios, and landing pads. Tell us which of those you want and how it will be used. A path to the front door, a patio for furniture, and a landing at a step are priced from the area and the access, not from a rate card on this site.",
    includes: ["Paver walkways & patios", "Walkways, patios, and landing pads"],
    sections: [
      {
        heading: "Describe the surface you want",
        paragraphs: [
          "Photos with a rough length and width are enough to open the estimate. Note whether the area is already concrete or soil, and whether anything has to come out first. If cars, a grill, or heavy furniture will sit on it, say so. That changes the conversation about the base, and the base is part of the scope we write down.",
        ],
      },
      {
        heading: "Water that already sits there",
        paragraphs: [
          "If rain pools in the spot you want paved, mention it. We will account for that in the scope instead of covering the low spot and leaving the problem. We do not publish a drainage detail here, because it depends on the yard.",
        ],
      },
      {
        heading: "What this page does not include",
        paragraphs: [
          "There is no brand list and no price per square foot. Material choices go in the written estimate after we see the space. If you already have a paver in mind, name it and we will tell you whether we will install it.",
        ],
      },
    ],
    relatedSlugs: ["retaining-walls", "fences-and-gates", "decks"],
  },
  "retaining-walls": {
    name: "Retaining walls",
    navLabel: "Retaining Walls",
    h1: "Retaining walls",
    metaTitle: "Retaining Walls | Canseco Yard Care LLC",
    metaDescription:
      "Small and medium retaining walls and yard leveling in Woodburn, Portland, and nearby cities. Canseco Yard Care LLC will say if a wall is outside that scope.",
    summary: "Small to medium retaining walls and the leveling that goes with them.",
    intro:
      "Our construction list includes retaining walls for small to medium jobs, along with leveling. That limit is intentional. A low wall that holds a planting bed is a different project from a tall wall holding a driveway, and we only quote the work that fits the small-to-medium scope.",
    includes: ["Retaining walls (small–medium)", "Leveling that goes with those walls"],
    sections: [
      {
        heading: "What to show us",
        paragraphs: [
          "Send photos from the top of the slope and from the bottom, and describe the change in height in plain language. Tell us what you want the flat ground for: a lawn, a shed pad, a walkway, or a bed. We use that to decide whether the job is a wall, leveling, or both.",
        ],
      },
      {
        heading: "When we will turn a wall down",
        paragraphs: [
          "If the height, the load above the wall, or the water moving through the slope looks beyond small to medium residential work, we will say so. We would rather decline the job than stretch this service to fit it. You will hear that before any work is scheduled.",
        ],
      },
      {
        heading: "Leveling without a tall wall",
        paragraphs: [
          "Some yards need soil moved more than they need a wall. Ask for leveling on the form if that is the goal. We will quote the part we can do and leave out work that belongs with an engineer.",
        ],
      },
    ],
    relatedSlugs: ["pavers-and-walkways", "fences-and-gates", "decks"],
  },
};

export const SERVICE_PAGES: ServicePage[] = SERVICE_ROUTES.map((route) => {
  const content = SERVICE_PAGE_CONTENT[route.slug];
  return {
    ...content,
    slug: route.slug,
    href: serviceHref(route.slug),
  };
});

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export function relatedServices(page: ServicePage): ServicePage[] {
  return page.relatedSlugs
    .map((slug) => getServicePage(slug))
    .filter((related): related is ServicePage => Boolean(related));
}
