import type { Dictionary } from "@/content/types";
import { Section } from "../ui";

export function Summary({ dict }: { dict: Dictionary }) {
  return (
    <Section id="summary" index="01" title={dict.summary.title}>
      <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="space-y-4 leading-relaxed text-zinc-300">
          {dict.summary.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="space-y-5">
          {dict.summary.facts.map((fact) => (
            <div key={fact.label} className="border-l-2 border-cyan-400/60 pl-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-500">{fact.label}</dt>
              <dd className="mt-1 text-zinc-200">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
