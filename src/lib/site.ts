import { existsSync } from "node:fs";
import path from "node:path";
import type { Locale } from "@/content";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

// Place the PDFs in public/cv/ with these names; the download buttons only
// render when the file exists at build time.
const cvFiles: Record<Locale, string> = {
  es: "diego-martin-benitez-cv-es.pdf",
  en: "diego-martin-benitez-cv-en.pdf",
};

export function cvHref(locale: Locale): string | null {
  const file = cvFiles[locale];
  return existsSync(path.join(process.cwd(), "public", "cv", file)) ? `/cv/${file}` : null;
}
