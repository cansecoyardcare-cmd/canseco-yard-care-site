import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { BalancedGrid, RELATED_PAIR_WIDTHS, RELATED_TRIO_WIDTHS } from "@/components/balanced-grid";
import { QuotePanel } from "@/components/quote-panel";
import { Subpage } from "@/components/subpage";
import { AREA_PAGES } from "@/lib/area-pages";
import { SERVICE_ROUTES } from "@/lib/routes";
import { breadcrumbJsonLd, getSiteUrl, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { getServicePage, relatedServices } from "@/lib/service-pages";
import { SERVICE_STOCK } from "@/lib/stock-images";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_ROUTES.map((route) => ({ slug: route.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.href,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const siteUrl = getSiteUrl();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.navLabel, path: page.href },
  ];
  const related = relatedServices(page);

  return (
    <Subpage
      breadcrumbs={crumbs}
      kicker="Services"
      title={page.h1}
      intro={page.intro}
      image={SERVICE_STOCK[page.slug]}
      jsonLd={[
        breadcrumbJsonLd(siteUrl, crumbs),
        serviceJsonLd(siteUrl, {
          name: page.name,
          description: page.metaDescription,
          path: page.href,
        }),
      ]}
    >
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="order-2 lg:order-1">
          <div className="space-y-8">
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
          </div>

          <section className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">What’s included</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {page.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Related services</h2>
            <BalancedGrid
              className="mt-4 gap-3"
              itemClassName={related.length === 3 ? RELATED_TRIO_WIDTHS : RELATED_PAIR_WIDTHS}
            >
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="block rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-sm hover:border-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                >
                  <span className="font-extrabold text-slate-900">{item.navLabel}</span>
                  <span className="mt-1 block leading-relaxed text-slate-600">{item.summary}</span>
                </Link>
              ))}
            </BalancedGrid>
            <p className="mt-4 text-sm">
              <Link className="font-semibold text-forest-800 underline" href="/services">
                All services
              </Link>
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Where we work</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              This service is available in the cities on our{" "}
              <Link className="font-semibold text-forest-800 underline" href="/areas">
                service area
              </Link>{" "}
              page. We are based in Woodburn.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {AREA_PAGES.map((area) => (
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
          </section>
        </div>
        <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:self-start">
          <QuotePanel
            placement={`service-${page.slug}`}
            body={`Tell us about the ${page.navLabel.toLowerCase()} work and the city. The quote button opens the request form.`}
          />
        </div>
      </div>
    </Subpage>
  );
}
