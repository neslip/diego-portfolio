import { repoUrl } from "@/content/profile";
import type { Dictionary } from "@/content/types";
import { Section, TagList } from "../ui";

export function OpenSource({ dict }: { dict: Dictionary }) {
  return (
    <Section id="open-source" index="05" title={dict.openSource.title}>
      <p className="mb-10 max-w-3xl leading-relaxed text-zinc-400">{dict.openSource.intro}</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {dict.openSource.repos.map((repo) => (
          <a
            key={repo.name}
            href={repoUrl(repo.name)}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors hover:border-cyan-400/60"
          >
            <h3 className="font-mono text-base font-semibold text-zinc-50 group-hover:text-cyan-400">
              {repo.name}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{repo.description}</p>
            <TagList items={repo.tags} className="mt-6" />
            <span className="mt-6 text-sm text-cyan-400">
              {dict.openSource.linkLabel} <span aria-hidden>↗</span>
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
