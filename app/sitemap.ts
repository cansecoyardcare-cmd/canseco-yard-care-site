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
    priority: path === "/" ? 1 : path === "/services" || path === "/areas" ? 0.8 : 0.7,
  }));
}
