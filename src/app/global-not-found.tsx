import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "404 · Diego Martín Benítez",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className="antialiased">
      <body className={`${geistMono.className} flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-300`}>
        <main className="space-y-4 px-6 text-center">
          <p className="text-5xl font-semibold text-cyan-400">404</p>
          <p>Página no encontrada · Page not found</p>
          <p className="space-x-4 text-sm">
            <Link href="/es" className="underline underline-offset-4 hover:text-cyan-400">
              Inicio
            </Link>
            <Link href="/en" className="underline underline-offset-4 hover:text-cyan-400">
              Home
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
