// Terminal komutlarının React'ten bağımsız mantığı: ayrıştırma, öneri, tamamlama.
// scripts/test-commandes.ts bu dosyayı test eder.

import type { Contenu, Lang, Profil } from "./profile";
import { LANGS } from "./types";

/** Terminalin tanıdığı komutlar (iç adlar). */
export const CONNUS = [
  "help", "whoami", "about", "cat", "ls", "projets", "open", "git", "parcours", "competences", "langues",
  "formation", "cv", "contact", "profil", "lang", "classique", "exit", "clear", "neofetch", "pwd", "cd",
  "tree", "history", "date", "echo", "man", "coffee", "hire",
] as const;

/** Her dilde yazılabilen diğer adlar. */
export const ALIAS: Record<string, string> = {
  aide: "help",
  hulp: "help",
  projects: "projets",
  projecten: "projets",
  languages: "langues",
  talen: "langues",
  education: "formation",
  opleiding: "formation",
  profile: "profil",
  profiel: "profil",
  skills: "competences",
  experience: "parcours",
  ervaring: "parcours",
  classic: "classique",
  klassiek: "classique",
  language: "lang",
  langue: "lang",
  taal: "lang",
  cafe: "coffee",
  café: "coffee",
  koffie: "coffee",
  quit: "exit",
  logout: "exit",
  ll: "ls",
  dir: "ls",
  cls: "clear",
};

const FICHIERS: Record<string, string> = {
  "profile.txt": "profil.txt",
  "skills.json": "competences.json",
};

/** Ham girdiyi iç komut adına ve argümana çevirir. */
export function analyser(brut: string): { nom: string; brutNom: string; arg: string; brutArg: string } {
  const cmd = brut.trim().replace(/\s+/g, " ");
  const [brutNom = "", ...args] = cmd.split(" ");
  const bas = brutNom.toLowerCase();
  const nom = ALIAS[bas] ?? bas;
  const brutArg = args.join(" ");
  const arg = FICHIERS[brutArg] ?? brutArg.replace(/^(projects|projecten)(\/|$)/, "projets$2").replace(/^~\//, "");
  return { nom, brutNom, arg, brutArg };
}

/** "sudo hire ridvan" tuzaktan önce yakalanır. */
export function estEmbauche(brut: string) {
  return /^\s*sudo\s+(hire|embauche[rz]?|neem\s+aan)\s+ridvan\s*$/i.test(brut);
}

/** İki kelime arasındaki düzenleme uzaklığı (yazım hatası önerisi için). */
function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Bilinmeyen bir komuta en yakın, bu dilde gösterilen komut adı. */
export function suggerer(brutNom: string, c: Contenu): string | null {
  const x = brutNom.toLowerCase();
  if (x.length < 2) return null;
  const candidats = [...new Set(nomsVisibles(c))];
  let meilleur: string | null = null;
  let min = Infinity;
  for (const k of candidats) {
    const dist = distance(x, k);
    if (dist < min) {
      min = dist;
      meilleur = k;
    }
  }
  const tolere = x.length <= 4 ? 1 : 2;
  return min > 0 && min <= tolere ? meilleur : null;
}

/** Bu dilde gösterilen komut adları (ilk kelime). */
export function nomsVisibles(c: Contenu) {
  const t = c.ui.terminal.cmd;
  return [
    "help", "whoami", "cat", "ls", "git", "contact", "clear", "open", "lang", "neofetch", "pwd", "cd", "tree",
    "history", "date", "echo", "man", "exit", t.projets, t.langues, t.formation, t.profil, "classique",
  ];
}

/** Komutların bu dildeki tam biçimleri. */
export function noms(c: Contenu) {
  const t = c.ui.terminal.cmd;
  return {
    profilTxt: `cat ${t.profilTxt}`,
    competences: `cat ${t.competencesJson}`,
    projets: `ls ${t.projets}`,
    projet: (slug: string) => `cat ${t.projets}/${slug}`,
    langues: t.langues,
    formation: t.formation,
    profil: (x: Profil) => `${t.profil} ${x}`,
  };
}

/** Yardım listesi: [komut, açıklama]. */
export function aide(c: Contenu): [string, string][] {
  const a = c.ui.terminal.aide;
  const n = noms(c);
  const autre: Lang = c.lang === "en" ? "nl" : "en";
  return [
    ["neofetch", a.neofetch],
    ["whoami", a.whoami],
    [n.profilTxt, a.profilTxt],
    [n.projets, a.projets],
    ["git log", a.gitlog],
    [n.competences, a.competences],
    [n.langues, a.langues],
    [n.formation, a.formation],
    ["ls cv", a.cv],
    ["contact", a.contact],
    [n.profil("it"), a.profil],
    [`lang ${autre}`, a.lang],
    ["clear", a.clear],
  ];
}

/** Alt çubuktaki kısayollar. */
export function raccourcis(c: Contenu) {
  const n = noms(c);
  return ["neofetch", n.projets, "git log", n.competences, "ls cv", "contact", "help"];
}

/** Tab tamamlama: tek eşleşmede tamamlar, birden fazlasında ortak öneki ve seçenekleri döner. */
export function completer(v: string, c: Contenu): { valeur: string; options: string[] } {
  const n = noms(c);
  let cibles: string[];
  let suffixe = "";
  if (!v.includes(" ")) {
    cibles = [...new Set(nomsVisibles(c))];
    suffixe = " ";
  } else {
    cibles = [
      ...c.projets.map((x) => n.projet(x.slug)),
      n.profilTxt,
      n.competences,
      n.projets,
      "ls cv",
      "git log",
      n.profil("data"),
      n.profil("it"),
      "man ridvan",
      ...LANGS.map((l) => `lang ${l}`),
    ];
  }
  const m = cibles.filter((x) => x.startsWith(v)).sort();
  if (m.length === 0) return { valeur: v, options: [] };
  if (m.length === 1) return { valeur: m[0] + suffixe, options: [] };
  let pre = m[0];
  for (const x of m) while (!x.startsWith(pre)) pre = pre.slice(0, -1);
  return { valeur: pre.length > v.length ? pre : v, options: m };
}

/** Adresle gelen ?cmd= değerini güvenli hâle getirir. */
export function cmdDepuisUrl(v: string | undefined): string | null {
  if (!v) return null;
  const s = v.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 80);
  return s || null;
}
