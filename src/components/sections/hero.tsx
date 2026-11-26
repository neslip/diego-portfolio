import { profile } from "@/content/profile";
import type { Dictionary } from "@/content/types";
import { buttonStyles, Container } from "../ui";

export function Hero({ dict, cv }: { dict: Dictionary; cv: string | null }) {
  return (
    <section id="top" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <Container className="relative">
        <p className="mb-6 flex items-center gap-2 font-mono text-xs text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden />
          {dict.hero.location}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">{profile.name}</h1>
        <p className="mt-4 text-xl text-zinc-200 sm:text-2xl">
          {dict.hero.role}
          <span className="text-zinc-500"> · </span>
          <span className="text-cyan-400">{dict.hero.tagline}</span>
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">{dict.hero.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#cases" className={buttonStyles.primary}>
            {dict.hero.primaryCta}
          </a>
          <a href="#contact" className={buttonStyles.secondary}>
            {dict.hero.secondaryCta}
          </a>
          {cv && (
            <a href={cv} download className={buttonStyles.secondary}>
              {dict.hero.cv}
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
