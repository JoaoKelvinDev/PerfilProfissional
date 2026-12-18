import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Páginas públicas do AutoClips (site, privacidade e termos), exigidas pela auditoria do TikTok. */

export const CONTACT_EMAIL = "jkelvindev@gmail.com";
export const UPDATED_AT = "18 de dezembro de 2026";

const NAV = [
  { to: "/autoclips", label: "AutoClips" },
  { to: "/autoclips/privacidade", label: "Privacidade / Privacy" },
  { to: "/autoclips/termos", label: "Termos / Terms" },
] as const;

export function AutoClipsShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 text-sm">
          <span className="mr-auto font-semibold tracking-tight">
            AutoClips <span className="text-muted-foreground">· JK Systems</span>
          </span>
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground font-medium" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <div className="mt-8 space-y-10">{children}</div>
      </main>
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-3xl px-5 py-6 text-xs text-muted-foreground">
          AutoClips é um projeto de João Kelvin B. Novais (JK Systems), Teresina-PI, Brasil. Contato:{" "}
          <a className="underline hover:text-foreground" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          . AutoClips não é afiliado, patrocinado nem endossado pelo TikTok. / AutoClips is not
          affiliated with, sponsored or endorsed by TikTok.
        </div>
      </footer>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 leading-relaxed text-muted-foreground [&_b]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

export function LangDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 pt-4 text-xs uppercase tracking-widest text-muted-foreground">
      <span className="h-px flex-1 bg-white/10" />
      {label}
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}
