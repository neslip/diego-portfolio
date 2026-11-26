import { profile } from "@/content/profile";
import type { Dictionary } from "@/content/types";
import { Container } from "./ui";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-zinc-800/60 py-8">
      <Container className="flex flex-col gap-2 text-xs text-zinc-500 sm:flex-row sm:justify-between">
        <p>© {profile.name}</p>
        <p>{dict.footer.builtWith}</p>
      </Container>
    </footer>
  );
}
