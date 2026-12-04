import type { Dictionary } from "@/content/types";
import { stackIcons } from "@/lib/stack-icons";
import { Section, TagList } from "../ui";

function IconMarquee({ names }: { names: string[] }) {
  // The list is rendered twice and translated by -50%, so the loop is seamless.
  // Spacing uses padding (not gap) so both halves have exactly the same width.
  const loop = [...names, ...names];

  return (
    <div className="group mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {loop.map((name, i) => {
          const icon = stackIcons[name];
          const isDuplicate = i >= names.length;
          return (
            <li
              key={`${name}-${i}`}
              title={name}
              aria-hidden={isDuplicate || undefined}
              className="px-6 text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <svg
                viewBox="0 0 24 24"
                role="img"
                aria-label={isDuplicate ? undefined : name}
                className="h-[50px] w-[50px] fill-current"
              >
                <path d={icon.path} />
              </svg>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Stack({ dict }: { dict: Dictionary }) {
  // Only items with a brand icon go in the carousel, in the order they appear.
  const iconNames = [...new Set(dict.stack.groups.flatMap((group) => group.items))].filter(
    (item) => item in stackIcons,
  );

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
      <IconMarquee names={iconNames} />
    </Section>
  );
}
