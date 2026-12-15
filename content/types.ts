// Dil dosyalarının (textes/fr.ts, en.ts, nl.ts) uyması gereken şekil.
// Bir alan eksikse TypeScript derlemeyi durdurur: çeviri unutulamaz.

export type Lang = "fr" | "en" | "nl";
export const LANGS: Lang[] = ["fr", "en", "nl"];

export type Profil = "data" | "it";
export const PROFILS: Profil[] = ["data", "it"];

/** Bir metin ya iki profilde aynıdır ya da profile göre değişir. */
export type ParProfil<T> = T | Record<Profil, T>;

export type Statut = "live" | "prod" | "done" | "wip";

export type Ui = {
  meta: { titre: string; description: string; noscript: string; noscriptLien: string; versionClassique: string };
  profilLabel: Record<Profil, string>;
  profil: string; // "profil"
  vueClassique: string;
  vueTerminal: string;
  passer: string;
  placeholder: string;
  bienvenue: (nom: string) => string;
  nav: { projets: string; parcours: string; cv: string; contact: string };
  statuts: Record<Statut, string>;
  sections: { langues: string; formation: string };
  contact: { email: string; linkedin: string; github: string; lieu: string };
  cvNote: string; // "PDF · FR"
  projet: {
    annee: string;
    statut: string;
    contexte: string;
    realise: string;
    resultat: string;
    retour: string;
    page: string;
    tous: string;
    introuvable: string;
  };
  terminal: {
    /** Komut adları: bu dilde gösterilen/yazılan biçim. */
    cmd: { profilTxt: string; competencesJson: string; projets: string; langues: string; formation: string; profil: string };
    aideTitre: string;
    aideIndice: string;
    aide: {
      whoami: string;
      profilTxt: string;
      projets: string;
      gitlog: string;
      competences: string;
      langues: string;
      formation: string;
      cv: string;
      contact: string;
      profil: string;
      lang: string;
      clear: string;
      neofetch: string;
      autres: string;
    };
    suggestion: string;
    manQuoi: string;
    cdErreur: (a: string) => string;
    lien: string;
    hire: { mdp: string; ok: string };
    cafe: string;
    nf: { titre: string; lieu: string; profil: string; langues: string; outils: string; projets: string; contact: string };
    catManquant: string;
    catAbsent: (f: string) => string;
    lsErreur: (a: string) => string;
    projetsEntete: (n: number, p: string) => string;
    gitErreur: (a: string) => string;
    date: string;
    cvClic: string;
    profilChange: string;
    profilFiltre: string;
    profilActuel: string;
    profilChanger: string;
    classique: string;
    exit: string;
    exitCv: string;
    inconnu: (c: string) => string;
    tapez: string;
    langChange: string;
    langActuelle: string;
    naughty: { tentatives: string; rang: string; cta: string; rangs: [string, string, string, string, string] };
  };
};

export type Textes = {
  ville: string;
  permis: string;
  titres: Record<Profil, { titre: string; sous: string }>;
  profilTexte: Record<Profil, string>;
  chiffres: Record<Profil, { n: string; label: string }[]>;
  competences: Record<Profil, { groupe: string; items: string[] }[]>;
  /** dil adı + seviye; yüzdeler ortak dosyada */
  langues: { langue: string; niveau: string }[];
  formation: { titre: string; lieu: string }[];
  experiences: Record<
    string,
    { poste: string; dates: string; org: ParProfil<string>; points: ParProfil<string[]> }
  >;
  projetsPersoCV: Record<Profil, string[]>;
  projets: Record<
    string,
    { titre: string; resume: string; contexte: string; realise: string[]; resultat: string }
  >;
  ui: Ui;
};
