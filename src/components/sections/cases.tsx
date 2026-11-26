import type { Dictionary } from "@/content/types";
import { Card, Section, TagList } from "../ui";

export function Cases({ dict }: { dict: Dictionary }) {
  return (
    <Section id="cases" index="03" title={dict.cases.title}>
      <p className="mb-2 font-mono text-xs uppercase tracking-wider text-cyan-400">{dict.cases.company}</p>
      <p className="mb-10 max-w-3xl leading-relaxed text-zinc-400">{dict.cases.intro}</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {dict.cases.items.map((item) => (
          <Card key={item.name} className="flex flex-col transition-colors hover:border-zinc-700">
            <h3 className="text-lg font-semibold text-zinc-50">{item.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{item.summary}</p>
            <TagList items={item.stack} className="mt-6" />
          </Card>
        ))}
      </div>
      <p className="mt-8 text-sm text-zinc-500">
        <a href="#open-source" className="underline decoration-zinc-700 underline-offset-4 hover:text-cyan-400">
          {dict.cases.note}
        </a>
      </p>
    </Section>
  );
}
