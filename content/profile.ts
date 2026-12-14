// Tek kaynak: site ve iki CV (data, it) bu dosyadan üretilir.
// Bir şey değişince yalnız burayı düzenle, sonra `npm run cv` ile PDF'leri yenile.

export type Profil = "data" | "it";
export const PROFILS: Profil[] = ["data", "it"];

/** Bir metin ya iki profilde aynıdır ya da profile göre değişir. */
type ParProfil<T> = T | Record<Profil, T>;

export function pour<T>(v: ParProfil<T>, p: Profil): T {
  if (v && typeof v === "object" && !Array.isArray(v) && "data" in v && "it" in v) {
    return (v as Record<Profil, T>)[p];
  }
  return v as T;
}

export const identite = {
  nom: "Rıdvan Gök",
  nomAscii: "ridvan",
  ville: "Liège, Belgique",
  permis: "Permis B · véhicule",
  telephone: "+32 465 62 09 90", // yalnız CV PDF'inde görünür, sitede değil
  email: "gkridvan@icloud.com",
  site: "ridvan-gok.eu",
  linkedin: "https://www.linkedin.com/in/rdvangogh/",
  github: "https://github.com/gkridvan",
};

export const titres: Record<Profil, { titre: string; sous: string }> = {
  data: { titre: "Data & BI Analyst", sous: "Odoo / ERP · Digitalisation" },
  it: { titre: "Gestionnaire IT & digitalisation", sous: "Support utilisateurs · Administration · Outils IA" },
};

export const profilTexte: Record<Profil, string> = {
  data:
    "Data & BI Analyst junior avec une expérience pratique en **Power BI, ETL et ERP (Odoo)**. Chez A.E.R GROUP, je digitalise la gestion d'un groupe de 6 marques : mise en place d'Odoo et Billit, outils de suivi Excel, sites web et infrastructure IT. En parallèle, je développe **TecnoFlow**, mon activité de services digitaux, avec un CRM Odoo alimenté par les données BCE. Approche pragmatique, orientée données et résultats.",
  it:
    "Profil polyvalent entre **l'administratif et l'IT**. Je gère au quotidien les outils, comptes, abonnements, sites web et la facturation de PME, j'installe le matériel sur place et j'accompagne les utilisateurs dans la prise en main de leurs outils. Curieux des nouveaux outils, notamment l'**intelligence artificielle**, je les teste, j'évalue leur utilité et je rédige des guides clairs. Je prends en main très rapidement un nouvel appareil ou logiciel. Organisé, patient et calme quand les demandes s'accumulent.",
};

export const chiffres: Record<Profil, { n: string; label: string }[]> = {
  data: [
    { n: "6", label: "marques gérées au sein du groupe" },
    { n: "2", label: "sites web trilingues mis en ligne" },
    { n: "~150", label: "tâches suivies et reportées" },
    { n: "69", label: "factures contrôlées et regroupées" },
  ],
  it: [
    { n: "10+", label: "sites web mis en ligne" },
    { n: "6", label: "marques gérées au sein d'un groupe" },
    { n: "~150", label: "tâches suivies et reportées" },
    { n: "2", label: "ERP mis en place (Odoo, Billit)" },
  ],
};

export const competences: Record<Profil, { groupe: string; items: string[] }[]> = {
  data: [
    { groupe: "Data & BI", items: ["Power BI", "DAX", "Power Query", "Excel", "SQL"] },
    { groupe: "Programmation", items: ["Python", "Pandas", "NumPy", "API", "Web scraping"] },
    { groupe: "ERP & gestion", items: ["Odoo Community", "Odoo.sh", "Odoo Online", "Odoo Studio", "Billit"] },
    { groupe: "Web & outils", items: ["React", "TypeScript", "HTML/CSS/JS", "Streamlit", "Git/GitHub", "Firebase", "Cloudflare", "Docker", "Linux"] },
  ],
  it: [
    { groupe: "Support & matériel", items: ["Postes Windows", "Comptes & e-mail", "Matériel & réseau"] },
    { groupe: "Administration IT", items: ["Abonnements", "Achats", "Factures", "Domaines & DNS"] },
    { groupe: "Bureautique & IA", items: ["Word", "Excel", "Outlook", "Teams", "Odoo", "Billit", "IA (Claude)"] },
    { groupe: "Web & systèmes", items: ["Linux", "Docker", "Cloudflare", "Git", "Power BI"] },
  ],
};

export const langues = [
  { langue: "Turc", niveau: "Natif", pct: 100 },
  { langue: "Anglais", niveau: "B2", pct: 72 },
  { langue: "Français", niveau: "B1–B2", pct: 64 },
  { langue: "Italien", niveau: "A1", pct: 18 },
];

export const formation = [
  { titre: "Bootcamp AI / Data Analytics & Engineering", lieu: "BeCode, Liège · 2024" },
  { titre: "Certificat en agriculture hydroponique", lieu: "Université Ege, Izmir · 2021 – 2022" },
  { titre: "Études d'ingénieur agronome", lieu: "Université Ege, Izmir · en pause" },
];

export type Experience = {
  id: string;
  poste: string;
  dates: string;
  actuel?: boolean;
  org: ParProfil<string>;
  /** Maddeler: `**kalın**` desteklenir. */
  points: ParProfil<string[]>;
};

export const experiences: Experience[] = [
  {
    id: "tecnoflow",
    poste: "Fondateur – services digitaux pour PME",
    dates: "Oct. 2026 – Présent",
    actuel: true,
    org: "**TecnoFlow**, Liège · indépendant à titre complémentaire · tecnoflow.be",
    points: {
      data: [
        "**Données & CRM :** import et mise à jour des données d'entreprises de la **BCE** dans le CRM Odoo ; suivi des leads du site jusqu'au devis.",
        "**ERP :** mise en place d'**Odoo 18** (CRM, devis avec signature en ligne, facturation électronique Peppol) sur un serveur Linux/Docker (sauvegardes chiffrées automatiques, VPN, double authentification).",
        "**Web & outils :** site multilingue (Next.js) connecté au CRM ; outil de calcul de prix pour le terrain (Cloudflare).",
      ],
      it: [
        "**Installation & support :** installation et configuration d'imprimantes, d'écrans TV et de caisses (POS) chez les clients, raccordement au réseau, prise en main et assistance des utilisateurs.",
        "**Outils de gestion :** mise en place d'Odoo 18 (CRM, devis avec signature en ligne, facturation électronique Peppol) sur un serveur Linux/Docker sécurisé (sauvegardes chiffrées, VPN, double authentification).",
        "**IA & documentation :** assistants IA pour le suivi des demandes clients ; rédaction de guides, procédures et conditions de vente (FR/NL).",
        "**Administratif :** fournisseurs, abonnements, devis, facturation et suivi des paiements.",
      ],
    },
  },
  {
    id: "aer",
    poste: "Chargé administratif & digital",
    dates: "Sept. 2026 – Présent",
    actuel: true,
    org: {
      data: "**A.E.R GROUP**, Drogenbos · groupe de rénovation et construction",
      it: "**A.E.R GROUP**, Drogenbos · groupe de rénovation et construction (6 marques)",
    },
    points: {
      data: [
        "**Systèmes de gestion :** installation et paramétrage d'Odoo et de Billit pour les devis et la facturation ; modèles de devis et générateur de devis automatique.",
        "**Suivi & reporting :** outils Excel (registre des devis, suivi du temps par projet) et reporting hebdomadaire au gérant.",
        "**Données administratives et financières :** contrôle et consolidation des factures, devis clients, listes de prix.",
        "**Web :** développement de 2 sites trilingues (FR/NL/EN) avec formulaires de devis connectés (Cloudflare, Resend), SEO et conformité RGPD.",
        "**IT & fournisseurs :** domaines, DNS, messageries, comptes utilisateurs ; achats et traduction EN→FR de catalogues techniques.",
      ],
      it: [
        "**IT :** noms de domaine, DNS, messageries professionnelles, comptes utilisateurs et postes de travail.",
        "**Administratif :** mise en place d'Odoo et de Billit, devis, contrôle et regroupement des factures, registre Excel des devis et suivi du temps.",
        "**Achats & fournisseurs :** demandes d'offres, suivi des achats, traduction EN→FR de catalogues techniques.",
        "**Web & communication :** 2 sites trilingues (FR/NL/EN), identité visuelle et réseaux sociaux des 6 marques ; reporting hebdomadaire au gérant.",
      ],
    },
  },
  {
    id: "gillet",
    poste: "Développeur Odoo / ERP",
    dates: "Mars 2026",
    org: {
      data: "**Philippe Gillet** · Conseil financier & immobilier (entreprise individuelle) · fin d'activité",
      it: "**Philippe Gillet** · Conseil financier & immobilier · mission terminée",
    },
    points: {
      data: [
        "Installation et configuration d'**Odoo Community, Odoo.sh et Odoo Online** ; personnalisation avec Odoo Studio.",
        "Automatisation de workflows et de logiques métier via les actions automatiques Odoo.",
        "Développement d'une **application IA d'estimation immobilière** (API Python) intégrée à Odoo.",
        "Intégrations VPS, GitHub, OVH et Odoo ; visites virtuelles 360° et formulaires métier.",
      ],
      it: [
        "Installation et configuration d'Odoo (Community, Odoo.sh, Online) ; automatisation de workflows.",
        "Application IA d'estimation immobilière intégrée à Odoo ; visites virtuelles 360°.",
      ],
    },
  },
  {
    id: "msf",
    poste: "Stagiaire Data Analytics",
    dates: "Déc. 2024 – Févr. 2025",
    org: "**Médecins Sans Frontières (MSF)**, Bruxelles",
    points: {
      data: [
        "Conception de **dashboards Power BI** pour le suivi des KPI opérationnels.",
        "Automatisation de la préparation des données (ETL) avec Power Query et DAX.",
        "Contribution aux flux de reporting avec des équipes transversales ; validation des données livrées.",
      ],
      it: ["Dashboards Power BI pour le suivi des KPI ; préparation des données avec Power Query et DAX."],
    },
  },
];

/** CV'nin altındaki kısa "projets personnels" listesi (yalnız IT CV'sinde). */
export const projetsPersoCV: Record<Profil, string[]> = {
  data: [],
  it: [
    "**Robot rover « rocker-bogie » construit de zéro :** mécanique, câblage, cartes de pilotage des moteurs et programmation.",
    "**Imprimante 3D :** passage à Klipper sur un mini-serveur Linux, maintenance et réglages ; modélisation 3D (Blender).",
  ],
};

export type Projet = {
  slug: string;
  titre: string;
  resume: string;
  profils: Profil[];
  stack: string[];
  annee: string;
  statut?: "en ligne" | "en production" | "terminé" | "en cours";
  lien?: string;
  contexte: string;
  realise: string[];
  resultat: string;
};

// NOT: metinler CV'deki iddialarla sınırlı tutuldu; ayrıntıları kullanıcı gözden geçirmeli.
export const projets: Projet[] = [
  {
    slug: "odoo-auto-heberge",
    titre: "Odoo 18 auto-hébergé",
    resume: "ERP complet (CRM, devis, factures Peppol) sur un mini-serveur Linux avec Docker, sauvegardes chiffrées et accès VPN.",
    profils: ["data", "it"],
    stack: ["Odoo 18", "Docker", "Linux", "PostgreSQL", "VPN", "2FA"],
    annee: "2026",
    statut: "en production",
    contexte: "TecnoFlow avait besoin d'un seul outil pour les prospects, les devis et la facturation, sans abonnement par utilisateur et avec les données sous contrôle.",
    realise: [
      "Installation d'Odoo 18 dans Docker sur un mini-PC Linux.",
      "Sauvegardes chiffrées automatiques chaque nuit vers un stockage séparé.",
      "Accès à distance par VPN et double authentification.",
      "CRM, devis avec signature en ligne et facturation électronique Peppol.",
    ],
    resultat: "Le système de gestion quotidien de TecnoFlow : prospects, devis et factures au même endroit.",
  },
  {
    slug: "import-bce-crm",
    titre: "Import BCE → CRM",
    resume: "Import et mise à jour des données d'entreprises de la Banque-Carrefour des Entreprises dans Odoo pour la prospection.",
    profils: ["data"],
    stack: ["Python", "ETL", "Odoo", "BCE / KBO"],
    annee: "2026",
    statut: "en production",
    contexte: "Pour prospecter par secteur, il faut une liste d'entreprises fiable et à jour, sans perdre l'historique des contacts déjà faits.",
    realise: [
      "Extraction et filtrage des données ouvertes de la BCE par secteur d'activité.",
      "Import dans le CRM Odoo et mises à jour régulières.",
      "Les entreprises radiées sont marquées, jamais supprimées : l'historique reste intact.",
    ],
    resultat: "Une base de prospection propre et à jour, directement dans le CRM.",
  },
  {
    slug: "site-tecnoflow",
    titre: "Site tecnoflow.be",
    resume: "Site multilingue en Next.js dont les demandes de contact arrivent directement dans le CRM Odoo.",
    profils: ["data", "it"],
    stack: ["Next.js", "TypeScript", "Tailwind", "Vercel", "Odoo"],
    annee: "2026",
    statut: "en ligne",
    lien: "https://tecnoflow.be",
    contexte: "Une vitrine pour les PME, avec des offres claires et un chemin simple entre la demande et le devis.",
    realise: [
      "Site multilingue en Next.js déployé sur Vercel.",
      "Prix et offres gérés depuis une seule source dans le code.",
      "Formulaire de contact relié au CRM Odoo : chaque demande devient un lead.",
    ],
    resultat: "Les demandes du site sont suivies dans le CRM jusqu'au devis.",
  },
  {
    slug: "calcul-prix-terrain",
    titre: "Outil de calcul de prix terrain",
    resume: "Petite application web pour chiffrer un devis sur place, chez le client, à partir d'une formule fixe.",
    profils: ["data", "it"],
    stack: ["JavaScript", "Cloudflare Pages"],
    annee: "2026",
    statut: "en ligne",
    contexte: "Sur le terrain, il faut donner un prix rapidement et sans erreur de calcul.",
    realise: [
      "Formule de prix codée une seule fois, jamais calculée à la main.",
      "Interface mobile, hébergée sur Cloudflare Pages.",
    ],
    resultat: "Un prix cohérent en quelques secondes, sur téléphone.",
  },
  {
    slug: "dashboards-msf",
    titre: "Dashboards KPI — MSF",
    resume: "Dashboards Power BI pour le suivi des KPI opérationnels pendant mon stage chez Médecins Sans Frontières.",
    profils: ["data"],
    stack: ["Power BI", "DAX", "Power Query"],
    annee: "2024–2025",
    statut: "terminé",
    contexte: "Stage Data Analytics à Bruxelles : les équipes avaient besoin de suivre leurs KPI opérationnels dans un format clair.",
    realise: [
      "Conception de dashboards Power BI.",
      "Préparation des données automatisée avec Power Query et DAX.",
      "Validation des données avec des équipes transversales.",
    ],
    resultat: "Des rapports réutilisables pour le suivi des KPI. (Données internes : pas de captures publiques.)",
  },
  {
    slug: "estimation-immobiliere-ia",
    titre: "Estimation immobilière IA",
    resume: "API Python d'estimation de biens immobiliers, intégrée à Odoo pour un conseiller financier.",
    profils: ["data"],
    stack: ["Python", "API", "Odoo", "IA"],
    annee: "2026",
    statut: "terminé",
    contexte: "Mission pour un conseiller financier et immobilier qui voulait estimer des biens depuis son ERP.",
    realise: [
      "Installation et configuration d'Odoo (Community, Odoo.sh, Online).",
      "API Python d'estimation, appelée depuis Odoo.",
      "Visites virtuelles 360° et formulaires métier.",
    ],
    resultat: "Une estimation disponible directement dans l'outil de travail du client.",
  },
  {
    slug: "imprimante-3d-klipper",
    titre: "Imprimante 3D sous Klipper",
    resume: "Passage d'une imprimante 3D à Klipper, piloté depuis un mini-serveur Linux.",
    profils: ["it"],
    stack: ["Linux", "Klipper", "Blender"],
    annee: "2026",
    statut: "en production",
    contexte: "Projet personnel : rendre l'imprimante plus précise et pilotable à distance.",
    realise: [
      "Installation de Klipper et de son interface web sur un mini-serveur Linux.",
      "Réglages, maintenance et modélisation 3D avec Blender.",
    ],
    resultat: "Une imprimante pilotée depuis le navigateur.",
  },
  {
    slug: "rover-rocker-bogie",
    titre: "Robot rover rocker-bogie",
    resume: "Robot à six roues construit de zéro : mécanique, câblage, cartes moteurs et programmation.",
    profils: ["it"],
    stack: ["Électronique", "Moteurs", "Programmation"],
    annee: "—",
    statut: "terminé",
    contexte: "Projet personnel pour apprendre la mécanique et l'électronique de bout en bout.",
    realise: [
      "Conception mécanique de la suspension rocker-bogie.",
      "Câblage et cartes de pilotage des moteurs.",
      "Programmation du déplacement.",
    ],
    resultat: "Un rover fonctionnel, construit entièrement à la main.",
  },
];

export const cvFichiers: Record<Profil, { fichier: string; label: string }> = {
  data: { fichier: "/cv/Ridvan_Gok_CV_Data-BI_FR.pdf", label: "CV Data & BI" },
  it: { fichier: "/cv/Ridvan_Gok_CV_Gestionnaire-IT_FR.pdf", label: "CV Gestionnaire IT" },
};
