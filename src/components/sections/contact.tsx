import type { Dictionary } from "@/content/types";
import { buttonStyles, Section } from "../ui";

export function Contact({ dict, cv }: { dict: Dictionary; cv: string | null }) {
  return (
    <Section id="contact" index="07" title={dict.contact.title}>
      <p className="max-w-2xl text-lg text-zinc-400">{dict.contact.text}</p>
      <a
        href={`mailto:${dict.contact.email}`}
        className="mt-6 inline-block font-mono text-xl text-zinc-50 underline decoration-cyan-400/60 underline-offset-8 transition-colors hover:text-cyan-400 sm:text-2xl"
      >
        {dict.contact.email}
      </a>
      <div className="mt-10 flex flex-wrap gap-3">
        {dict.contact.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={buttonStyles.secondary}>
            {link.label} <span aria-hidden>↗</span>
          </a>
        ))}
        {cv && (
          <a href={cv} download className={buttonStyles.primary}>
            {dict.contact.cv}
          </a>
        )}
      </div>
    </Section>
  );
}
