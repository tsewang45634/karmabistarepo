import type { MetadataRoute } from "next";
import { mainNav, siteConfig } from "@/config/site";
import { getTrekSlugs } from "@/services/trekService";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getTrekSlugs();
  const pages = mainNav.map((item) => ({
    url: new URL(item.href, siteConfig.url).toString(),
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const treks = slugs.map((slug) => ({
    url: new URL(`/treks/${slug}`, siteConfig.url).toString(),
    priority: 0.7,
  }));
  return [...pages, ...treks];
}
