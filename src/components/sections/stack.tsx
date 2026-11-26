import type { Dictionary } from "@/content/types";
import { Section, TagList } from "../ui";

export function Stack({ dict }: { dict: Dictionary }) {
  return (
    <Section id="stack" index="02" title={dict.stack.title}>
      <dl className="grid gap-8 sm:grid-cols-2">
        {dict.stack.groups.map((group) => (
          <div key={group.label}>
            <dt className="mb-3 text-sm font-medium text-zinc-400">{group.label}</dt>
            <dd>
              <TagList items={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
