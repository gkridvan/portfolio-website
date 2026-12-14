import Terminal from "@/components/Terminal";
import { identite, profilTexte, titres } from "@/content/profile";

export default async function Home({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const { p } = await searchParams;
  const profil = p === "it" ? "it" : "data";

  return (
    <main className="bg-[radial-gradient(ellipse_at_top,#1b2330_0%,#0d1117_60%)]">
      {/* Moteurs de recherche et lecteurs d'écran : résumé texte de la page */}
      <div className="sr-only">
        <h1>
          {identite.nom} · {titres[profil].titre}
        </h1>
        <p>{profilTexte[profil].replace(/\*\*/g, "")}</p>
        <a href="/classique">Version classique du portfolio</a>
      </div>
      <noscript>
        <p className="p-6">
          Ce portfolio est un terminal interactif qui a besoin de JavaScript.{" "}
          <a href="/classique" className="underline">
            Ouvrir la version classique
          </a>
          .
        </p>
      </noscript>
      <Terminal profilInitial={profil} />
    </main>
  );
}
