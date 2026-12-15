import { langOu404 } from "@/lib/lang";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Prompt from "@/components/Prompt";
import { LANGS, type Lang, SLUGS, chemin, contenu } from "@/content/profile";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const p = contenu(lang as Lang).projets.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.titre} · Rıdvan Gök`,
    description: p.resume,
    alternates: {
      canonical: chemin(lang as Lang, `/projets/${slug}`),
      languages: { fr: `/projets/${slug}`, en: `/en/projets/${slug}`, nl: `/nl/projets/${slug}` },
    },
  };
}

export default async function ProjetPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string; slug: string }>;
  searchParams: Promise<{ p?: string }>;
}) {
  const { lang: l, slug } = await params;
  const lang = langOu404(l);
  const { p } = await searchParams;
  const { projets, ui } = contenu(lang);
  const projet = projets.find((x) => x.slug === slug);
  if (!projet) notFound();
  const q = p === "it" ? "?p=it" : "";
  const retour = `${chemin(lang, "/classique")}${q}#projets`;

  return (
    <article className="space-y-10 pt-12">
      <div className="space-y-4">
        <Prompt cmd={`cat ${ui.terminal.cmd.projets}/${projet.slug}/README.md`} as="p" />
        <h1 className="text-3xl sm:text-4xl font-bold text-white">{projet.titre}</h1>
        <p className="prose-sans max-w-3xl text-lg leading-relaxed">{projet.resume}</p>
        {projet.image && (
          <Image
            src={projet.image}
            alt={projet.titre}
            width={1280}
            height={800}
            priority
            className="h-auto w-full max-w-3xl rounded border border-[var(--line)]"
          />
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
          <span>
            {ui.projet.annee} : {projet.annee}
          </span>
          <span>
            {ui.projet.statut} : <span className="text-[var(--green)]">{ui.statuts[projet.statut]}</span>
          </span>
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
        <h2 className="text-[var(--blue)]">## {ui.projet.contexte}</h2>
        <p className="prose-sans max-w-3xl text-[15px] leading-relaxed">{projet.contexte}</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-[var(--blue)]">## {ui.projet.realise}</h2>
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
        <h2 className="text-[var(--blue)]">## {ui.projet.resultat}</h2>
        <p className="prose-sans max-w-3xl text-[15px] leading-relaxed">{projet.resultat}</p>
      </section>

      <Link href={retour} className="inline-block text-sm text-[var(--muted)] hover:text-[var(--fg)]">
        $ cd .. <span className="text-[var(--blue)]">← {ui.projet.retour}</span>
      </Link>
    </article>
  );
}
