import Link from "next/link";
import { locales, type Locale } from "@/content/locales";
import type { Dictionary } from "@/content/types";
import { Container } from "./ui";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const other = locales.find((l) => l !== locale) ?? locale;
  const nav = [
    { href: "#cases", label: dict.nav.cases },
    { href: "#open-source", label: dict.nav.openSource },
    { href: "#experience", label: dict.nav.experience },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="font-mono text-sm font-semibold text-zinc-100 hover:text-cyan-400">
          diego<span className="text-cyan-400">.</span>benitez
        </a>
        <nav className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-zinc-100">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href={`/${other}`}
            hrefLang={other}
            title={dict.nav.switchLanguage}
            aria-label={dict.nav.switchLanguage}
            className="rounded-md border border-zinc-700 px-2.5 py-1 font-mono text-xs uppercase text-zinc-300 transition-colors hover:border-cyan-400 hover:text-cyan-400"
          >
            {other}
          </Link>
        </nav>
      </Container>
    </header>
  );
}
