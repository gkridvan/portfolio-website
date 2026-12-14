import { langOu404 } from "@/lib/lang";
import Link from "next/link";
import LangSwitch from "@/components/LangSwitch";
import { type Lang, chemin, contenu } from "@/content/profile";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = langOu404((await params).lang);
  const { identite, ui } = contenu(lang);
  const base = chemin(lang, "/classique");
  const nav = [
    { href: `${base}#projets`, label: ui.nav.projets },
    { href: `${base}#parcours`, label: ui.nav.parcours },
    { href: `${base}#cv`, label: ui.nav.cv },
    { href: `${base}#contact`, label: ui.nav.contact },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 text-sm">
          <Link href={chemin(lang, "/")} className="whitespace-nowrap">
            <span className="text-[var(--green)]">{identite.nomAscii}</span>
            <span className="text-[var(--muted)]">@liege</span>
          </Link>
          <nav className="hidden md:flex gap-5 overflow-x-auto">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-[var(--muted)] hover:text-[var(--fg)] whitespace-nowrap">
                ./{n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitch lang={lang} path="/classique" className="text-xs" />
            <Link
              href={chemin(lang, "/")}
              className="shrink-0 rounded-md border border-[var(--green)] px-3 py-1.5 text-xs font-semibold text-[var(--green)] transition hover:bg-[var(--green)] hover:text-[var(--bg)] sm:text-sm"
            >
              &gt;_ <span className="hidden sm:inline">{ui.vueTerminal}</span>
              <span className="sm:hidden">term</span>
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 pb-24">{children}</main>
      <footer className="border-t border-[var(--line)] py-6 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} {identite.nom} · {identite.ville} · exit 0
      </footer>
    </div>
  );
}
