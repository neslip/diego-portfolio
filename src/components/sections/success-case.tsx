import type { Dictionary } from "@/content/types";
import { Card, Section, TagList } from "../ui";

export function SuccessCase({ dict }: { dict: Dictionary }) {
  const sc = dict.successCase;
  return (
    <Section id="success-case" index="04" title={sc.title}>
      <Card className="border-l-4 border-l-cyan-400 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-semibold text-zinc-50">{sc.name}</h3>
          <p className="font-mono text-xs text-zinc-400">{sc.role}</p>
        </div>
        <p className="mt-4 max-w-3xl leading-relaxed text-zinc-300">{sc.description}</p>
        <ul className="mt-6 space-y-2 text-sm text-zinc-400">
          {sc.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="text-cyan-400" aria-hidden>
                ▹
              </span>
              {h}
            </li>
          ))}
        </ul>
        <TagList items={sc.stack} className="mt-6" />
        <p className="mt-6 text-xs text-zinc-500">{sc.note}</p>
      </Card>
    </Section>
  );
}
