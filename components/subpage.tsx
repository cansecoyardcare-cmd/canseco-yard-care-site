import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { PhotoBand } from "@/components/photo-band";
import { Badge } from "@/components/ui";
import type { StockImage } from "@/lib/stock-images";

export function Subpage({
  breadcrumbs,
  jsonLd,
  kicker,
  title,
  intro,
  image,
  children,
}: {
  breadcrumbs: { name: string; path: string }[];
  jsonLd: object[];
  kicker?: string;
  title: string;
  intro: string;
  image: StockImage;
  children: ReactNode;
}) {
  return (
    <main>
      <JsonLd data={jsonLd} />
      <PhotoBand image={image} priority>
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-cream">
              {breadcrumbs.map((crumb, index) => {
                const last = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.path}-${crumb.name}`} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden="true">/</span> : null}
                    {last ? (
                      <span className="font-medium text-gold-100" aria-current="page">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link
                        href={crumb.path}
                        className="underline decoration-cream/40 underline-offset-2 hover:text-gold-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                      >
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="mt-6 max-w-3xl">
            {kicker ? <Badge>{kicker}</Badge> : null}
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-cream sm:text-5xl">{title}</h1>
            <p className="mt-4 text-base leading-relaxed text-cream sm:text-lg">{intro}</p>
          </div>
        </div>
      </PhotoBand>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">{children}</div>
    </main>
  );
}
