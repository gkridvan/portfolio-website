import { langOu404 } from "@/lib/lang";
import Terminal from "@/components/Terminal";
import { cmdDepuisUrl } from "@/content/commandes";
import { type Lang, chemin, contenu } from "@/content/profile";

export default async function Home({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ p?: string; cmd?: string }>;
}) {
  const lang = langOu404((await params).lang);
  const { p, cmd } = await searchParams;
  const profil = p === "it" ? "it" : "data";
  const c = contenu(lang);
  const classique = chemin(lang, "/classique");

  return (
    <main className="bg-[radial-gradient(ellipse_at_top,#1b2330_0%,#0d1117_60%)]">
      {/* Arama motorları ve ekran okuyucular için sayfanın metin özeti */}
      <div className="sr-only">
        <h1>
          {c.identite.nom} · {c.titres[profil].titre}
        </h1>
        <p>{c.profilTexte[profil].replace(/\*\*/g, "")}</p>
        <a href={classique}>{c.ui.meta.versionClassique}</a>
      </div>
      <noscript>
        <p className="p-6">
          {c.ui.meta.noscript}{" "}
          <a href={classique} className="underline">
            {c.ui.meta.noscriptLien}
          </a>
          .
        </p>
      </noscript>
      <Terminal key={lang} lang={lang} profilInitial={profil} cmdInitial={cmdDepuisUrl(cmd)} />
    </main>
  );
}
