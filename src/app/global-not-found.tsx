import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "@/components/RootDocument";

// Com um root layout por idioma não há layout único para compor o 404,
// então ele é uma página completa e bilíngue (ativado em next.config.ts).
export const metadata: Metadata = {
  title: "404 | Arthur Paião",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument locale="pt">
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="card max-w-md w-full p-8 text-center">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-fg">Página não encontrada</h1>
          <p lang="en" className="mt-1 text-subtle">
            Page not found
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn btn-primary">
              Voltar ao início
            </Link>
            <Link href="/en" lang="en" className="btn btn-ghost">
              Back to home
            </Link>
          </div>
        </div>
      </main>
    </RootDocument>
  );
}
