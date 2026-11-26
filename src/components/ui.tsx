import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-5xl px-6 ${className}`}>{children}</div>;
}

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-zinc-800/60 py-20 sm:py-24">
      <Container>
        <h2 className="mb-10 flex items-baseline gap-3 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          <span className="font-mono text-sm font-normal text-cyan-400">{index}</span>
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-xs text-zinc-300">
      {children}
    </li>
  );
}

export function TagList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 ${className}`}>{children}</div>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400";

export const buttonStyles = {
  primary: `${buttonBase} bg-cyan-400 text-zinc-950 hover:bg-cyan-300`,
  secondary: `${buttonBase} border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:text-white`,
};
