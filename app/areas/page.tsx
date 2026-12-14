import Link from "next/link";
import { BalancedGrid, PAIR_WIDTHS, TRIO_WIDTHS } from "@/components/balanced-grid";
import { QuotePanel } from "@/components/quote-panel";
import { Subpage } from "@/components/subpage";
import { AREA_PAGES, HUB_ONLY_AREAS } from "@/lib/area-pages";
import { breadcrumbJsonLd, getSiteUrl, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { STOCK } from "@/lib/stock-images";
import { HOURS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Service Areas | Canseco Yard Care LLC",
  description:
    "Yard care in Portland, Woodburn, Happy Valley, Beaverton, Tualatin, West Linn, and Sherwood. Also Aurora, Lake Oswego, Clackamas, and Milwaukie. Free estimates.",
  path: "/areas",
});

export default function AreasPage() {
  const siteUrl = getSiteUrl();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Service areas", path: "/areas" },
  ];

  return (
    <Subpage
      breadcrumbs={crumbs}
      kicker="Service area"
      title="Areas we serve"
      image={STOCK.frontLawn}
      intro="These are the cities where Canseco Yard Care LLC takes on yard maintenance and construction. The seven below have their own pages. Four more are on the list without a separate page, so this hub stays useful instead of repeating the same paragraph under every town name."
      jsonLd={[
        breadcrumbJsonLd(siteUrl, crumbs),
        itemListJsonLd(
          siteUrl,
          "Canseco Yard Care service areas",
          AREA_PAGES.map((page) => ({ name: page.city, path: page.href })),
        ),
      ]}
    >
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="order-2 space-y-12 lg:order-1">
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">City pages</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Each page covers the services we actually offer, our hours, and how to request a quote. Hours everywhere are {HOURS.summary}. {HOURS.sunday}.
            </p>
            <div className="mt-6 flex flex-col gap-4">
              {[AREA_PAGES.slice(0, 4), AREA_PAGES.slice(4)].map((group, index) => (
                <BalancedGrid
                  key={index === 0 ? "lead" : "tail"}
                  className="gap-4"
                  itemClassName={index === 0 ? PAIR_WIDTHS : TRIO_WIDTHS}
                >
                  {group.map((page) => (
                    <Link
                      key={page.slug}
                      href={page.href}
                      className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                    >
                      <span className="text-lg font-extrabold text-slate-900">{page.city}, OR</span>
                      <span className="mt-2 block text-sm leading-relaxed text-slate-600">{page.summary}</span>
                    </Link>
                  ))}
                </BalancedGrid>
              ))}
            </div>
          </section>

          <section id="more-cities">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Also on our list</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              These cities are part of the service area. They do not have dedicated pages. Put the city on the quote form and we will confirm we can schedule the visit.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {HUB_ONLY_AREAS.map((area) => (
                <li key={area.city} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-lg font-extrabold text-slate-900">{area.city}, OR</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <p className="text-sm leading-relaxed text-slate-600">
            Service details live on the{" "}
            <Link className="font-semibold text-forest-800 underline" href="/services">
              services
            </Link>{" "}
            page: maintenance, cleanups, garden care, decks, fences, pavers, and retaining walls.
          </p>
        </div>
        <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:self-start">
          <QuotePanel
            placement="areas-hub"
            body="Tell us the city and the work. You’ll get a written estimate before the job is booked."
          />
        </div>
      </div>
    </Subpage>
  );
}
