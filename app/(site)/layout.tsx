import Link from "next/link";
import { identite } from "@/content/profile";

const nav = [
  { href: "/classique#projets", label: "projets" },
  { href: "/classique#parcours", label: "parcours" },
  { href: "/classique#cv", label: "cv" },
  { href: "/classique#contact", label: "contact" },
];

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 text-sm">
          <Link href="/" className="whitespace-nowrap">
            <span className="text-[var(--green)]">{identite.nomAscii}</span>
            <span className="text-[var(--muted)]">@liege</span>
          </Link>
          <nav className="hidden sm:flex gap-5 overflow-x-auto">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-[var(--muted)] hover:text-[var(--fg)] whitespace-nowrap">
                ./{n.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/"
            className="shrink-0 rounded-md border border-[var(--green)] px-3 py-1.5 text-xs font-semibold text-[var(--green)] transition hover:bg-[var(--green)] hover:text-[var(--bg)] sm:text-sm"
          >
            &gt;_ Vue terminal
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 pb-24">{children}</main>
      <footer className="border-t border-[var(--line)] py-6 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} {identite.nom} · Liège · exit 0
      </footer>
    </div>
  );
}
