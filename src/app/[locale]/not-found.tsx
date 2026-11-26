import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="font-mono text-5xl font-semibold text-cyan-400">404</p>
      <p className="mt-4">Página no encontrada · Page not found</p>
      <p className="mt-6 space-x-4 text-sm">
        <Link href="/es" className="underline underline-offset-4 hover:text-cyan-400">
          Inicio
        </Link>
        <Link href="/en" className="underline underline-offset-4 hover:text-cyan-400">
          Home
        </Link>
      </p>
    </Container>
  );
}
