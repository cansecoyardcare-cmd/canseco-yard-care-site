import Link from "next/link";
import { CcbLink } from "@/components/ccb-link";
import { QuotePanel } from "@/components/quote-panel";
import { Subpage } from "@/components/subpage";
import { Badge } from "@/components/ui";
import { STOCK } from "@/lib/stock-images";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { breadcrumbJsonLd, getSiteUrl, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { LICENSE_TRUST } from "@/lib/site";

const MAINTENANCE = ["yard-maintenance", "yard-cleanup", "garden-maintenance"] as const;
const CONSTRUCTION = ["decks", "fences-and-gates", "pavers-and-walkways", "retaining-walls"] as const;

export const metadata = pageMetadata({
  title: "Landscaping Services | Canseco Yard Care LLC",
  description:
    "Yard maintenance, cleanups, garden care, decks, fences, pavers, and retaining walls from Canseco Yard Care LLC in Woodburn, OR. Free estimates. Mon–Sat 8–6.",
  path: "/services",
});

function pagesFor(slugs: readonly string[]) {
  return slugs
    .map((slug) => SERVICE_PAGES.find((page) => page.slug === slug))
    .filter((page): page is (typeof SERVICE_PAGES)[number] => Boolean(page));
}

export default function ServicesPage() {
  const siteUrl = getSiteUrl();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];
  const maintenance = pagesFor(MAINTENANCE);
  const construction = pagesFor(CONSTRUCTION);

  return (
    <Subpage
      breadcrumbs={crumbs}
      kicker="What we do"
      title="Maintenance and construction"
      image={STOCK.frontLawn}
      intro="These are the services already listed on our homepage, each with its own page so you can see what the visit includes before you request an estimate. We are based in Woodburn, Oregon. Prices are not published here. Every job is quoted from the property."
      jsonLd={[
        breadcrumbJsonLd(siteUrl, crumbs),
        itemListJsonLd(
          siteUrl,
          "Canseco Yard Care services",
          SERVICE_PAGES.map((page) => ({ name: page.name, path: page.href })),
        ),
      ]}
    >
      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Badge className="whitespace-nowrap">{LICENSE_TRUST.en}</Badge>
        <CcbLink variant="chip" />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="order-2 space-y-12 lg:order-1">
          <section id="maintenance">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Maintenance</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Recurring lawn care, a one-time cleanup, and bed work are quoted separately. You can ask for more than one in the same request.
            </p>
            <ul className="mt-6 grid gap-4">
              {maintenance.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={page.href}
                    className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                  >
                    <span className="text-lg font-extrabold text-slate-900">{page.navLabel}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-slate-600">{page.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="construction">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Yard construction</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Fences, decks, pavers, and small to medium retaining walls are the construction items on the homepage. Sod and turf installation is quoted with that work and does not have its own page. Name it on the form if you want it.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {construction.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={page.href}
                    className="block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                  >
                    <span className="text-lg font-extrabold text-slate-900">{page.navLabel}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-slate-600">{page.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <p className="text-sm leading-relaxed text-slate-600">
            Not sure which visit you need? Describe the yard on the quote form and we will say whether it is maintenance, a cleanup, or construction. Cities we cover are on the{" "}
            <Link className="font-semibold text-forest-800 underline" href="/areas">
              service areas
            </Link>{" "}
            page.
          </p>
        </div>
        <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:self-start">
          <QuotePanel
            placement="services-hub"
            body="Describe the work and the city. Quote buttons open the request form on our homepage, or you can open that same form in a new tab."
          />
        </div>
      </div>
    </Subpage>
  );
}
