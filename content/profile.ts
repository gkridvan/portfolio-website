// Tek kaynak: site (fr/en/nl) ve iki CV (yalnız fr) buradan üretilir.
// - Dile bağlı olmayan bilgiler (adres, bağlantılar, projelerin stack'i, yüzdeler) bu dosyada.
// - Bütün metinler content/textes/{fr,en,nl}.ts içinde; üçü de aynı tipe (types.ts) uymak zorunda.
// Bir şey değişince metni üç dilde de düzelt, sonra `npm run cv` ile PDF'leri yenile.

import { en } from "./textes/en";
import { fr } from "./textes/fr";
import { nl } from "./textes/nl";
import type { Lang, ParProfil, Profil, Statut, Textes } from "./types";

export { LANGS, PROFILS } from "./types";
export type { Lang, Profil } from "./types";

export function pour<T>(v: ParProfil<T>, p: Profil): T {
  if (v && typeof v === "object" && !Array.isArray(v) && "data" in v && "it" in v) {
    return (v as Record<Profil, T>)[p];
  }
  return v as T;
}

export const identite = {
  nom: "Rıdvan Gök",
  nomAscii: "ridvan",
  telephone: "+32 465 62 09 90", // yalnız CV PDF'inde görünür, sitede değil
  email: "gkridvan@icloud.com",
  site: "ridvan-gok.eu",
  linkedin: "https://www.linkedin.com/in/rdvangogh/",
  github: "https://github.com/gkridvan",
};

/** Dil seviyesi çubukları (aynı sıra: textes.*.langues) */
const languesPct = [100, 72, 64, 18];

/** Deneyimler, yeniden eskiye. Metinler: textes.*.experiences[id] */
const experiencesBase: { id: string; actuel?: boolean }[] = [
  { id: "tecnoflow", actuel: true },
  { id: "aer", actuel: true },
  { id: "gillet" },
  { id: "msf" },
];

/** Projeler. Metinler: textes.*.projets[slug] */
const projetsBase: {
  slug: string;
  profils: Profil[];
  stack: string[];
  annee: string;
  statut: Statut;
  lien?: string;
  /** public/ altındaki ekran görüntüsü */
  image?: string;
}[] = [
  { slug: "odoo-auto-heberge", profils: ["data", "it"], stack: ["Odoo 18", "Docker", "Linux", "PostgreSQL", "VPN", "2FA"], annee: "2026", statut: "prod" },
  { slug: "import-bce-crm", profils: ["data"], stack: ["Python", "ETL", "Odoo", "BCE / KBO"], annee: "2026", statut: "prod" },
  { slug: "site-tecnoflow", profils: ["data", "it"], stack: ["Next.js", "TypeScript", "Tailwind", "Vercel", "Odoo"], annee: "2026", statut: "live", lien: "https://tecnoflow.be", image: "/projets/site-tecnoflow.png" },
  { slug: "calcul-prix-terrain", profils: ["data", "it"], stack: ["JavaScript", "Cloudflare Pages"], annee: "2026", statut: "live" },
  { slug: "dashboards-msf", profils: ["data"], stack: ["Power BI", "DAX", "Power Query"], annee: "2024–2025", statut: "done" },
  { slug: "estimation-immobiliere-ia", profils: ["data"], stack: ["Python", "API", "Odoo", "IA"], annee: "2026", statut: "done" },
  { slug: "imprimante-3d-klipper", profils: ["it"], stack: ["Linux", "Klipper", "Blender"], annee: "2026", statut: "prod" },
  { slug: "rover-rocker-bogie", profils: ["it"], stack: ["Électronique", "Moteurs", "Programmation"], annee: "—", statut: "done" },
];

export const SLUGS = projetsBase.map((p) => p.slug);

/** CV'ler yalnız Fransızca. */
export const cvFichiers: Record<Profil, { fichier: string; label: string }> = {
  data: { fichier: "/cv/Ridvan_Gok_CV_Data-BI_FR.pdf", label: "CV Data & BI" },
  it: { fichier: "/cv/Ridvan_Gok_CV_Gestionnaire-IT_FR.pdf", label: "CV Gestionnaire IT" },
};

const TEXTES: Record<Lang, Textes> = { fr, en, nl };

export type Projet = (typeof projetsBase)[number] & Textes["projets"][string];
export type Experience = (typeof experiencesBase)[number] & Textes["experiences"][string];

/** Bir dilin bütün içeriği, ortak bilgilerle birleşmiş. */
export function contenu(lang: Lang) {
  const t = TEXTES[lang];
  return {
    lang,
    identite: { ...identite, ville: t.ville, permis: t.permis },
    titres: t.titres,
    profilTexte: t.profilTexte,
    chiffres: t.chiffres,
    competences: t.competences,
    langues: t.langues.map((l, i) => ({ ...l, pct: languesPct[i] ?? 0 })),
    formation: t.formation,
    experiences: experiencesBase.map((e) => ({ ...e, ...t.experiences[e.id] })) as Experience[],
    projets: projetsBase.map((p) => ({ ...p, ...t.projets[p.slug] })) as Projet[],
    projetsPersoCV: t.projetsPersoCV,
    cvFichiers,
    ui: t.ui,
  };
}

export type Contenu = ReturnType<typeof contenu>;

/** Bir yolun o dildeki adresi: fr kökte, diğerleri /en, /nl altında. */
export function chemin(lang: Lang, path: string) {
  if (lang === "fr") return path || "/";
  return `/${lang}${path === "/" ? "" : path}`;
}
