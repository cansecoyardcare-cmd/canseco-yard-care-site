import type { MetadataRoute } from "next";
import { indexablePaths } from "@/lib/routes";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return indexablePaths().map((path) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: sitemapPriority(path),
  }));
}

function sitemapPriority(path: string): number {
  if (path === "/") return 1;
  if (path === "/es") return 0.9;
  if (path === "/services" || path === "/areas") return 0.8;
  return 0.7;
}
