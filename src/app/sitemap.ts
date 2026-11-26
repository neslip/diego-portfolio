import type { MetadataRoute } from "next";
import { locales } from "@/content/locales";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, new URL(`/${l}`, siteUrl).href]));
  return locales.map((locale) => ({
    url: new URL(`/${locale}`, siteUrl).href,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
