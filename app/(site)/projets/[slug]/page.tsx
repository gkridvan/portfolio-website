import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Prompt from "@/components/Prompt";
import { projets } from "@/content/profile";

export function generateStaticParams() {
  return projets.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projets.find((x) => x.slug === slug);
  return p ? { title: `${p.titre} · Rıdvan Gök`, description: p.resume } : {};
}

export default async function ProjetPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ p?: string }>;
}) {
  const { slug } = await params;
  const { p } = await searchParams;
  const projet = projets.find((x) => x.slug === slug);
  if (!projet) notFound();
  const retour = p === "it" ? "/classique?p=it#projets" : "/classique#projets";

  return (
    <article className="space-y-10 pt-12">
      <div className="space-y-4">
        <Prompt cmd={`cat projets/${projet.slug}/README.md`} as="p" />
        <h1 className="text-3xl sm:text-4xl font-bold text-white">{projet.titre}</h1>
        <p className="prose-sans max-w-3xl text-lg leading-relaxed">{projet.resume}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
          <span>année : {projet.annee}</span>
          {projet.statut && <span>statut : <span className="text-[var(--green)]">{projet.statut}</span></span>}
          {projet.lien && (
            <a href={projet.lien} className="text-[var(--blue)] hover:underline">
              {projet.lien.replace("https://", "")} ↗
            </a>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {projet.stack.map((s) => (
            <span key={s} className="rounded bg-white/5 px-2 py-0.5 text-xs text-[var(--muted)]">
              {s}
            </span>
          ))}
        </div>
      </div>

      <section className="space-y-2">
        <h2 className="text-[var(--blue)]">## Contexte</h2>
        <p className="prose-sans max-w-3xl text-[15px] leading-relaxed">{projet.contexte}</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-[var(--blue)]">## Réalisé</h2>
        <ul className="prose-sans max-w-3xl space-y-1.5 text-[15px] leading-relaxed">
          {projet.realise.map((r) => (
            <li key={r} className="flex gap-2">
              <span className="text-[var(--green)]">+</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-[var(--blue)]">## Résultat</h2>
        <p className="prose-sans max-w-3xl text-[15px] leading-relaxed">{projet.resultat}</p>
      </section>

      <Link href={retour} className="inline-block text-sm text-[var(--muted)] hover:text-[var(--fg)]">
        $ cd .. <span className="text-[var(--blue)]">← retour aux projets</span>
      </Link>
    </article>
  );
}
