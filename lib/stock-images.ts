import type { ServiceSlug } from "@/lib/routes";

/** Decorative stock photo. Alt text describes the scene and does not claim it is company work. */
export type StockImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
};

export const STOCK = {
  heroYard: {
    src: "/images/stock/hero-yard.webp",
    alt: "Residential side yard with a mowed lawn, stepping stones, and evergreen trees",
    width: 1600,
    height: 992,
  },
  frontLawn: {
    src: "/images/stock/front-lawn.webp",
    alt: "Freshly mowed front lawn with trimmed foundation shrubs",
    width: 1600,
    height: 978,
  },
  flowerBed: {
    src: "/images/stock/flower-bed.webp",
    alt: "Mulched flower bed with purple coneflowers and yellow black-eyed Susans",
    width: 1200,
    height: 734,
  },
  cedarFence: {
    src: "/images/stock/cedar-fence.webp",
    alt: "Cedar privacy fence in sunlight under a blue sky",
    width: 1600,
    height: 978,
    objectPosition: "center 82%",
  },
  woodDeck: {
    src: "/images/stock/wood-deck.webp",
    alt: "Wood deck and steps beside a backyard lawn",
    width: 1400,
    height: 856,
  },
  paverWalkway: {
    src: "/images/stock/paver-walkway.webp",
    alt: "Grey paver walkway with grass growing in the joints",
    width: 1500,
    height: 917,
  },
  stoneWall: {
    src: "/images/stock/stone-wall.webp",
    alt: "Dry-stacked stone wall",
    width: 1400,
    height: 856,
  },
} as const satisfies Record<string, StockImage>;

export const SERVICE_STOCK: Record<ServiceSlug, StockImage> = {
  "yard-maintenance": STOCK.frontLawn,
  "yard-cleanup": STOCK.heroYard,
  "garden-maintenance": STOCK.flowerBed,
  decks: STOCK.woodDeck,
  "fences-and-gates": STOCK.cedarFence,
  "pavers-and-walkways": STOCK.paverWalkway,
  "retaining-walls": STOCK.stoneWall,
};
