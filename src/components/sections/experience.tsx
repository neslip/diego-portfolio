import type { Dictionary } from "@/content/types";
import { Section, TagList } from "../ui";

export function Experience({ dict }: { dict: Dictionary }) {
  return (
    <Section id="experience" index="06" title={dict.experience.title}>
      <ol className="relative space-y-12 border-l border-zinc-800 pl-8">
        {dict.experience.jobs.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[2.3rem] h-3 w-3 rounded-full border-2 border-cyan-400 bg-zinc-950"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold text-zinc-50">
                {job.role} <span className="text-zinc-500">·</span>{" "}
                <span className="text-cyan-400">{job.company}</span>
              </h3>
              <p className="font-mono text-xs text-zinc-500">
                {job.period} · {job.location}
              </p>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{job.description}</p>
            {job.note && <p className="mt-2 text-xs text-zinc-500">{job.note}</p>}
            <TagList items={job.stack} className="mt-4" />
          </li>
        ))}
      </ol>
    </Section>
  );
}
