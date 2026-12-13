import Link from "next/link";
import { notFound } from "next/navigation";
import { BalancedGrid, PAIR_WIDTHS, TRIO_WIDTHS } from "@/components/balanced-grid";
import { QuotePanel } from "@/components/quote-panel";
import { Subpage } from "@/components/subpage";
import { getAreaPage, nearbyAreas } from "@/lib/area-pages";
import { AREA_ROUTES } from "@/lib/routes";
import { breadcrumbJsonLd, getSiteUrl, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { STOCK } from "@/lib/stock-images";
import { HOURS } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREA_ROUTES.map((route) => ({ slug: route.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getAreaPage(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.href,
  });
}

export default async function AreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getAreaPage(slug);
  if (!page) notFound();

  const siteUrl = getSiteUrl();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Service areas", path: "/areas" },
    { name: page.city, path: page.href },
  ];
  const nearby = nearbyAreas(page);

  return (
    <Subpage
      breadcrumbs={crumbs}
      kicker={page.city}
      title={page.h1}
      intro={page.intro}
      image={STOCK.frontLawn}
      jsonLd={[
        breadcrumbJsonLd(siteUrl, crumbs),
        serviceJsonLd(siteUrl, {
          name: `Yard care in ${page.city}, Oregon`,
          description: page.metaDescription,
          path: page.href,
          cities: [page.city],
        }),
      ]}
    >
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="order-2 space-y-10 lg:order-1">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-base leading-relaxed text-slate-600">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Services in {page.city}</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Open a page for what that visit includes, then request a quote for the {page.city} property.
            </p>
            <div className="mt-4 flex flex-col gap-4">
              {[SERVICE_PAGES.slice(0, 4), SERVICE_PAGES.slice(4)].map((group, index) => (
                <BalancedGrid
                  key={index === 0 ? "lead" : "tail"}
                  className="gap-4"
                  itemClassName={index === 0 ? PAIR_WIDTHS : TRIO_WIDTHS}
                >
                  {group.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      className="block rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-sm hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                    >
                      <span className="font-extrabold text-slate-900">{service.navLabel}</span>
                      <span className="mt-1 block leading-relaxed text-slate-600">{service.summary}</span>
                    </Link>
                  ))}
                </BalancedGrid>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Hours</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {HOURS.daysLabel}, {HOURS.timeLabel}. {HOURS.sunday}. Calls, visits, and quote follow-up stay inside those hours.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Nearby areas</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {nearby.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={area.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                  >
                    {area.city}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <Link className="font-semibold text-forest-800 underline" href="/areas">
                All service areas
              </Link>
            </p>
          </section>
        </div>
        <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:self-start">
          <QuotePanel
            placement={`area-${page.slug}`}
            title={`Quote a ${page.city} yard`}
            body={`Name ${page.city} on the request and describe the work. The written estimate includes the schedule before anything is booked.`}
          />
        </div>
      </div>
    </Subpage>
  );
}
