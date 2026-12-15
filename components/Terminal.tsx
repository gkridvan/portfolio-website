"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Rich from "@/components/Rich";
import { aide, analyser, completer, estEmbauche, noms, raccourcis, suggerer } from "@/content/commandes";
import { ARTS, type Piege, detecter, rang, texte } from "@/content/naughty";
import { LANGS, PROFILS, type Contenu, type Lang, type Profil, chemin, contenu, pour } from "@/content/profile";

/* ------------------------------------------------------------------ */
/* Tıklanabilir çıktı: bir komutu terminalde yazılıyormuş gibi çalıştırır */

const ExecCtx = createContext<(cmd: string) => void>(() => {});

function Cmd({ c, children, className = "" }: { c: string; children?: ReactNode; className?: string }) {
  const exec = useContext(ExecCtx);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        exec(c);
      }}
      className={`text-left underline decoration-dotted underline-offset-4 hover:bg-[var(--blue)]/15 hover:decoration-solid ${className || "text-[var(--blue)]"}`}
    >
      {children ?? c}
    </button>
  );
}

const G = ({ children }: { children: ReactNode }) => <span className="text-[var(--green)]">{children}</span>;
const M = ({ children }: { children: ReactNode }) => <span className="text-[var(--muted)]">{children}</span>;
const W = ({ children }: { children: ReactNode }) => <span className="text-white">{children}</span>;
const Y = ({ children }: { children: ReactNode }) => <span className="text-[var(--yellow)]">{children}</span>;
const B = ({ children }: { children: ReactNode }) => <span className="text-[var(--blue)]">{children}</span>;

function hash(s: string) {
  let h = 5381;
  for (const c of s) h = (h * 33) ^ c.charCodeAt(0);
  return (h >>> 0).toString(16).padStart(7, "0").slice(0, 7);
}

const DATE_LOCALE: Record<Lang, string> = { fr: "fr-BE", en: "en-GB", nl: "nl-BE" };

const LOGO = String.raw`
 ____   ____
|  _ \ / ___|
| |_) | |  _
|  _ <| |_| |
|_| \_\\____|
`;

const TASSE = String.raw`
   ( (
    ) )
  ........
  |      |]
  \      /
   '----'
`;

/* ------------------------------------------------------------------ */
/* Komutlar                                                            */

type Actions = { setP: (p: Profil) => void; setLang: (l: Lang) => void; historique: () => string[] };

function lienDirect(c: Contenu, cmd: string, p: Profil) {
  return `${chemin(c.lang, "/")}?cmd=${encodeURIComponent(cmd)}${p === "it" ? "&p=it" : ""}`;
}

function rendre(brut: string, p: Profil, act: Actions, c: Contenu): ReactNode {
  const { nom, brutNom, arg, brutArg } = analyser(brut);
  const { identite, titres, chiffres, profilTexte, projets, experiences, competences, langues, formation, cvFichiers, ui } =
    c;
  const t = ui.terminal;
  const n = noms(c);
  const r = (x: string) => rendre(x, p, act, c);
  const liste = projets.filter((x) => x.profils.includes(p));

  switch (nom) {
    case "":
      return null;

    case "help":
      return (
        <div>
          <div className="mb-2">
            {t.aideTitre} <M>{t.aideIndice}</M> :
          </div>
          <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]">
            {aide(c).map(([k, d]) => (
              <div key={k} className="contents">
                <Cmd c={k} />
                <M>{d}</M>
              </div>
            ))}
          </div>
          <div className="mt-2">
            <M>{t.aide.autres}</M>
          </div>
        </div>
      );

    case "neofetch": {
      const ti = titres[p];
      const lignes: [string, ReactNode][] = [
        [t.nf.titre, ti.titre],
        [t.nf.lieu, identite.ville],
        [t.nf.profil, <Cmd key="p" c={n.profil(p === "data" ? "it" : "data")} className="text-[var(--fg)]">{ui.profilLabel[p]}</Cmd>],
        [t.nf.langues, langues.map((l) => `${l.langue} ${l.niveau}`).join(", ")],
        [t.nf.outils, competences[p].flatMap((g) => g.items).slice(0, 8).join(", ")],
        [t.nf.projets, <Cmd key="pr" c={n.projets}>{`${liste.length} ${t.cmd.projets}/`}</Cmd>],
        [
          t.nf.contact,
          <a key="m" href={`mailto:${identite.email}`} className="text-[var(--blue)] underline">
            {identite.email}
          </a>,
        ],
        ["cv", <Cmd key="cv" c="ls cv">{cvFichiers[p].label} · PDF</Cmd>],
      ];
      return (
        <div className="flex flex-col gap-4 sm:flex-row">
          <pre className="shrink-0 font-bold leading-tight text-[var(--green)]" aria-hidden="true">
            {LOGO.replace(/^\n/, "")}
          </pre>
          <div className="min-w-0">
            <div>
              <G>{identite.nomAscii}</G>
              <M>@</M>
              <G>liege</G>
            </div>
            <M>{"-".repeat(12)}</M>
            {lignes.map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <span className="w-24 shrink-0 text-[var(--yellow)]">{k}</span>
                <span className="min-w-0 prose-sans">{v}</span>
              </div>
            ))}
            <div className="mt-2 flex gap-0" aria-hidden="true">
              {["#30363d", "#f85149", "#3fb950", "#d29922", "#58a6ff", "#bc8cff", "#39c5cf", "#c9d1d9"].map((col) => (
                <span key={col} className="h-3 w-6" style={{ background: col }} />
              ))}
            </div>
          </div>
        </div>
      );
    }

    case "whoami": {
      const ti = titres[p];
      return (
        <div>
          <div className="text-2xl sm:text-4xl font-bold text-white leading-tight">{identite.nom}</div>
          <div className="text-[var(--green)] text-lg">{ti.titre}</div>
          <M>
            {ti.sous} · {identite.ville}
          </M>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 max-w-3xl">
            {chiffres[p].map((x) => (
              <div key={x.label} className="border border-[var(--line)] px-3 py-2">
                <div className="text-xl font-bold text-white">{x.n}</div>
                <div className="prose-sans text-xs text-[var(--muted)]">{x.label}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "about":
      return r("cat profil.txt");

    case "cat": {
      if (arg === "profil.txt") {
        return (
          <p className="prose-sans max-w-3xl leading-relaxed">
            <Rich text={profilTexte[p]} strongClass="text-white font-semibold" />
          </p>
        );
      }
      if (arg === "competences.json") return r("competences");
      if (arg.startsWith("projets/")) return r(`open ${arg.slice(8).replace(/\/(README\.md)?$/, "")}`);
      if (!arg)
        return (
          <M>
            {t.catManquant} <Cmd c={n.profilTxt} />
          </M>
        );
      return <span>{t.catAbsent(brutArg)}</span>;
    }

    case "ls": {
      const a = arg.replace(/^-\w+\s*/, "");
      if (a === "" || a === "~" || a === ".") {
        return (
          <div className="flex flex-wrap gap-x-6">
            <Cmd c={n.projets}>{t.cmd.projets}/</Cmd>
            <Cmd c="ls cv">cv/</Cmd>
            <Cmd c={n.profilTxt} className="text-[var(--fg)]">
              {t.cmd.profilTxt}
            </Cmd>
            <Cmd c={n.competences} className="text-[var(--fg)]">
              {t.cmd.competencesJson}
            </Cmd>
          </div>
        );
      }
      if (a.startsWith("projets")) return r("projets");
      if (a.startsWith("cv")) return r("cv");
      return <span>{t.lsErreur(brutArg)}</span>;
    }

    case "cd": {
      if (["", "~", "..", "/", ".", "-"].includes(arg)) return null;
      if (arg.replace(/\/$/, "") === "projets") return r("projets");
      if (arg.replace(/\/$/, "") === "cv") return r("cv");
      if (arg.startsWith("projets/")) return r(`open ${arg.slice(8).replace(/\/$/, "")}`);
      return <span>{t.cdErreur(brutArg)}</span>;
    }

    case "pwd":
      return <span>/home/{identite.nomAscii}</span>;

    case "tree":
      return (
        <pre className="whitespace-pre-wrap leading-relaxed">
          <B>~</B>
          {"\n├── "}
          <Cmd c={n.projets}>{t.cmd.projets}/</Cmd>
          {liste.map((x, i) => (
            <span key={x.slug}>
              {"\n│   " + (i === liste.length - 1 ? "└── " : "├── ")}
              <Cmd c={n.projet(x.slug)}>{x.slug}/</Cmd>
            </span>
          ))}
          {"\n├── "}
          <Cmd c="ls cv">cv/</Cmd>
          {PROFILS.map((x, i) => (
            <span key={x}>
              {"\n│   " + (i === PROFILS.length - 1 ? "└── " : "├── ")}
              <a href={cvFichiers[x].fichier} download className="text-[var(--fg)] underline">
                {cvFichiers[x].fichier.split("/").pop()}
              </a>
            </span>
          ))}
          {"\n├── "}
          <Cmd c={n.profilTxt} className="text-[var(--fg)]">{t.cmd.profilTxt}</Cmd>
          {"\n└── "}
          <Cmd c={n.competences} className="text-[var(--fg)]">{t.cmd.competencesJson}</Cmd>
        </pre>
      );

    case "history": {
      const h = act.historique();
      return (
        <div>
          {h.map((x, i) => (
            <div key={i} className="flex gap-3">
              <M>{String(i + 1).padStart(4, " ")}</M>
              <Cmd c={x} className="text-[var(--fg)]">{x}</Cmd>
            </div>
          ))}
        </div>
      );
    }

    case "date":
      return <span>{new Date().toLocaleString(DATE_LOCALE[c.lang], { dateStyle: "full", timeStyle: "short" })}</span>;

    case "echo":
      return <span className="whitespace-pre-wrap break-all">{brutArg}</span>;

    case "man": {
      if (arg === "ridvan" || arg === identite.nomAscii) {
        return (
          <div className="max-w-3xl space-y-2">
            <div className="flex justify-between">
              <span>RIDVAN(1)</span>
              <M>User Commands</M>
              <span>RIDVAN(1)</span>
            </div>
            <div>
              <W>NAME</W>
              <div className="pl-6">
                ridvan — {titres[p].titre}
              </div>
            </div>
            <div>
              <W>SYNOPSIS</W>
              <div className="pl-6">
                ridvan [--{t.cmd.profil}=data|it] [--lang=fr|en|nl]
              </div>
            </div>
            <div>
              <W>DESCRIPTION</W>
              <p className="prose-sans pl-6 leading-relaxed">
                <Rich text={profilTexte[p]} strongClass="text-white font-semibold" />
              </p>
            </div>
            <div>
              <W>SEE ALSO</W>
              <div className="flex flex-wrap gap-x-4 pl-6">
                <Cmd c={n.projets} />
                <Cmd c="git log" />
                <Cmd c="ls cv" />
                <Cmd c="contact" />
              </div>
            </div>
          </div>
        );
      }
      const d = aide(c).find(([k]) => k.split(" ")[0] === arg || k === arg);
      if (d) {
        return (
          <div>
            <W>NAME</W>
            <div className="pl-6">
              <Cmd c={d[0]} /> — {d[1]}
            </div>
          </div>
        );
      }
      return (
        <span>
          {t.manQuoi} <Cmd c="man ridvan" />
        </span>
      );
    }

    case "projets":
      return (
        <div>
          <M>{t.projetsEntete(liste.length, p)}</M>
          <div className="mt-1 space-y-1">
            {liste.map((x) => (
              <div key={x.slug} className="flex flex-col sm:grid sm:grid-cols-[7rem_5.5rem_17rem_1fr] sm:items-baseline">
                <span className="hidden sm:inline">
                  <M>drwxr-xr-x</M>
                </span>
                <span className="hidden sm:inline">
                  <M>{x.annee}</M>
                </span>
                <span>
                  <Cmd c={n.projet(x.slug)}>{x.slug}/</Cmd>
                </span>
                <span className="prose-sans text-sm text-[var(--muted)]">{x.titre}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "open": {
      const x = projets.find((y) => y.slug === arg);
      if (!x) {
        return (
          <span>
            {ui.projet.introuvable} : {arg || "?"}. <Cmd c={n.projets} />
          </span>
        );
      }
      return (
        <div className="max-w-3xl space-y-2">
          <div>
            <W>
              <span className="text-xl font-bold">{x.titre}</span>
            </W>
            <span className="ml-3 text-sm">
              <G>● {ui.statuts[x.statut]}</G>
            </span>
          </div>
          <p className="prose-sans leading-relaxed">{x.resume}</p>
          {x.image && (
            <Image
              src={x.image}
              alt={x.titre}
              width={1280}
              height={800}
              className="h-auto w-full max-w-2xl rounded border border-[var(--line)]"
            />
          )}
          <div className="flex flex-wrap gap-1.5">
            {x.stack.map((s) => (
              <span key={s} className="bg-white/5 px-2 py-0.5 text-xs text-[var(--muted)]">
                {s}
              </span>
            ))}
          </div>
          <div>
            <span className="text-[var(--blue)]">## {ui.projet.contexte}</span>
            <p className="prose-sans leading-relaxed">{x.contexte}</p>
          </div>
          <div>
            <span className="text-[var(--blue)]">## {ui.projet.realise}</span>
            <ul className="prose-sans">
              {x.realise.map((ligne) => (
                <li key={ligne} className="flex gap-2">
                  <G>+</G>
                  <span>{ligne}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="text-[var(--blue)]">## {ui.projet.resultat}</span>
            <p className="prose-sans leading-relaxed">{x.resultat}</p>
          </div>
          <div className="flex flex-wrap gap-x-5 text-sm">
            {x.lien && (
              <a href={x.lien} target="_blank" rel="noreferrer" className="text-[var(--blue)] underline">
                {x.lien.replace("https://", "")} ↗
              </a>
            )}
            <Link
              href={chemin(c.lang, `/projets/${x.slug}`) + (p === "it" ? "?p=it" : "")}
              className="text-[var(--blue)] underline"
            >
              {ui.projet.page} ↗
            </Link>
            <a href={lienDirect(c, n.projet(x.slug), p)} className="text-[var(--blue)] underline">
              {t.lien} #
            </a>
            <Cmd c={n.projets}>← {ui.projet.tous}</Cmd>
          </div>
        </div>
      );
    }

    case "git":
    case "parcours": {
      if (nom === "git" && arg !== "log" && arg !== "log parcours") {
        return (
          <span>
            {t.gitErreur(brutArg)} <Cmd c="git log" />
          </span>
        );
      }
      return (
        <div className="space-y-4 max-w-3xl">
          {experiences.map((e) => (
            <div key={e.id}>
              <div>
                <Y>commit {hash(e.id)}</Y>
                {e.actuel && <G> (HEAD)</G>}
              </div>
              <div>
                <M>{t.date}: </M>
                {e.dates}
              </div>
              <div className="mt-1 pl-4">
                <W>
                  <span className="font-semibold">{e.poste}</span>
                </W>
                <div className="prose-sans text-sm text-[var(--muted)]">
                  <Rich text={pour(e.org, p)} strongClass="text-[var(--fg)] font-medium" />
                </div>
                <ul className="prose-sans mt-1 space-y-0.5">
                  {pour(e.points, p).map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <G>+</G>
                      <span>
                        <Rich text={pt} strongClass="text-white font-semibold" />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      );
    }

    case "competences":
      return (
        <pre className="whitespace-pre-wrap leading-relaxed">
          <M>{"{"}</M>
          {"\n"}
          {competences[p].map((g, i) => (
            <span key={g.groupe}>
              {"  "}
              <span className="text-[var(--blue)]">&quot;{g.groupe}&quot;</span>
              <M>: [</M>
              {g.items.map((it, j) => (
                <span key={it}>
                  <G>&quot;{it}&quot;</G>
                  {j < g.items.length - 1 && <M>, </M>}
                </span>
              ))}
              <M>]{i < competences[p].length - 1 ? "," : ""}</M>
              {"\n"}
            </span>
          ))}
          <M>{"}"}</M>
        </pre>
      );

    case "langues":
      return (
        <div className="space-y-0.5">
          {langues.map((l) => (
            <div key={l.langue} className="flex gap-3">
              <span className="w-20">{l.langue}</span>
              <G>{"█".repeat(Math.round(l.pct / 10)).padEnd(10, "░")}</G>
              <M>{l.niveau}</M>
            </div>
          ))}
        </div>
      );

    case "formation":
      return (
        <div className="space-y-1">
          {formation.map((f) => (
            <div key={f.titre}>
              <W>{f.titre}</W> <M>· {f.lieu}</M>
            </div>
          ))}
        </div>
      );

    case "cv":
      return (
        <div className="space-y-1">
          {PROFILS.map((x) => (
            <div key={x}>
              <a href={cvFichiers[x].fichier} download className="text-[var(--blue)] underline">
                {cvFichiers[x].fichier.split("/").pop()}
              </a>
              <M>
                {" "}
                · {cvFichiers[x].label} · {ui.cvNote} · {t.cvClic}
              </M>
            </div>
          ))}
        </div>
      );

    case "contact": {
      const lab = (s: string) => s.padEnd(9, " ");
      return (
        <div className="space-y-0.5 whitespace-pre-wrap">
          <div>
            <M>{lab(ui.contact.email)}</M>
            <a href={`mailto:${identite.email}`} className="text-[var(--blue)] underline">
              {identite.email}
            </a>
          </div>
          <div>
            <M>{lab(ui.contact.linkedin)}</M>
            <a href={identite.linkedin} target="_blank" rel="noreferrer" className="text-[var(--blue)] underline">
              {identite.linkedin.replace("https://www.", "").replace(/\/$/, "")}
            </a>
          </div>
          <div>
            <M>{lab(ui.contact.github)}</M>
            <a href={identite.github} target="_blank" rel="noreferrer" className="text-[var(--blue)] underline">
              {identite.github.replace("https://", "")}
            </a>
          </div>
          <div>
            <M>{lab(ui.contact.lieu)}</M>
            {identite.ville} · {identite.permis}
          </div>
        </div>
      );
    }

    case "profil": {
      if (arg === "data" || arg === "it") {
        act.setP(arg);
        return (
          <div>
            <G>✓</G> {t.profilChange} → <W>{titres[arg].titre}</W>
            <div>
              <M>{t.profilFiltre} </M>
              <Cmd c="whoami" />
            </div>
          </div>
        );
      }
      return (
        <div>
          {t.profilActuel} : <W>{p}</W> <M>({titres[p].titre})</M>
          <div>
            {t.profilChanger} : <Cmd c={n.profil("data")} /> <M>·</M> <Cmd c={n.profil("it")} />
          </div>
        </div>
      );
    }

    case "lang": {
      if ((LANGS as string[]).includes(arg) && arg !== c.lang) {
        act.setLang(arg as Lang);
        return (
          <div>
            <G>✓</G> {t.langChange} → <W>{arg}</W>
          </div>
        );
      }
      return (
        <div>
          {t.langActuelle} : <W>{c.lang}</W>
          <div>
            {LANGS.map((l, i) => (
              <span key={l}>
                {i > 0 && <M> · </M>}
                <Cmd c={`lang ${l}`} />
              </span>
            ))}
          </div>
        </div>
      );
    }

    case "classique": {
      const href = chemin(c.lang, "/classique") + (p === "it" ? "?p=it" : "");
      return (
        <span>
          {t.classique} :{" "}
          <Link href={href} className="text-[var(--blue)] underline">
            {href} ↗
          </Link>
        </span>
      );
    }

    case "coffee":
      return (
        <div>
          <pre className="leading-tight text-[var(--yellow)]" aria-hidden="true">
            {TASSE.replace(/^\n/, "")}
          </pre>
          <span>
            {t.cafe} <Cmd c="contact" />
          </span>
        </div>
      );

    case "exit":
      return (
        <span>
          {t.exit} <M>{t.exitCv} </M>
          <Cmd c="ls cv" />
        </span>
      );

    default: {
      const s = suggerer(brutNom, c);
      return (
        <span>
          {t.inconnu(brutNom)} <Cmd c="help" />
          {s && (
            <>
              {" · "}
              {t.suggestion} <Cmd c={brutArg ? `${s} ${brutArg}` : s}>{brutArg ? `${s} ${brutArg}` : s}</Cmd> ?
            </>
          )}
        </span>
      );
    }
  }
}

/* ------------------------------------------------------------------ */

type Entree = { id: number; cmd: string; out: ReactNode };
type Tache = { cmd: string; anime: boolean };

/** "sudo hire ridvan" */
function Embauche({ c }: { c: Contenu }) {
  const h = c.ui.terminal.hire;
  return (
    <div>
      <div>
        <M>{h.mdp}</M> ••••••••
      </div>
      <div>
        <G>✓ {h.ok}</G> <Cmd c="ls cv" /> <M>·</M> <Cmd c="contact" />
      </div>
    </div>
  );
}

/** Saldırı denemesine cevap: meme + mesaj + sayaç */
function Naughty({ piege, n, c }: { piege: Piege; n: number; c: Contenu }) {
  const tx = texte(piege, c.lang);
  const nt = c.ui.terminal.naughty;
  return (
    <div className="naughty max-w-3xl border border-[#f85149]/60 bg-[#f85149]/10 p-3">
      <pre className="overflow-x-auto text-[11px] leading-tight text-[#f85149] sm:text-xs" aria-hidden="true">
        {ARTS[piege.art].replace(/^\n/, "")}
      </pre>
      <div className="mt-2 font-bold tracking-widest text-[#f85149]">⚠ NAUGHTY · {tx.nom}</div>
      <p className="prose-sans mt-1 leading-relaxed text-[var(--fg)]">{tx.message}</p>
      <div className="mt-2 text-xs text-[var(--muted)]">
        {nt.tentatives} : <span className="text-[var(--yellow)]">{n}</span> · {nt.rang} :{" "}
        <span className="text-[var(--yellow)]">{nt.rangs[rang(n)]}</span>
      </div>
      {n >= 3 && (
        <div className="mt-2">
          <G>{nt.cta}</G> <Cmd c="ls cv" /> <M>·</M> <Cmd c="contact" />
        </div>
      )}
    </div>
  );
}

export default function Terminal({
  lang,
  profilInitial,
  cmdInitial = null,
}: {
  lang: Lang;
  profilInitial: Profil;
  cmdInitial?: string | null;
}) {
  const c = contenu(lang);
  const n = noms(c);
  const router = useRouter();
  const [entrees, setEntrees] = useState<Entree[]>([]);
  const [frappe, setFrappe] = useState<{ cmd: string; n: number } | null>(null);
  const [saisie, setSaisie] = useState("");
  const [profil, setProfilState] = useState<Profil>(profilInitial);
  const [ouvert, setOuvert] = useState(false);
  const [secousse, setSecousse] = useState(0);
  const tentatives = useRef(0);

  const profilRef = useRef<Profil>(profilInitial);
  const file = useRef<Tache[]>([]);
  const idRef = useRef(0);
  const histo = useRef<string[]>([]);
  const histoPos = useRef(-1);
  const corps = useRef<HTMLDivElement>(null);
  const champ = useRef<HTMLInputElement>(null);
  const reduit = useRef(false);
  const rapide = useRef(false);
  const occupe = useRef(false);

  const accueil = chemin(lang, "/");

  const setProfil = useCallback(
    (p: Profil) => {
      profilRef.current = p;
      setProfilState(p);
      window.history.replaceState(null, "", p === "it" ? `${accueil}?p=it` : accueil);
    },
    [accueil],
  );

  const setLang = useCallback(
    (l: Lang) => {
      setTimeout(() => router.push(chemin(l, "/") + (profilRef.current === "it" ? "?p=it" : "")), 350);
    },
    [router],
  );

  const terminer = useCallback(
    (cmd: string) => {
      if (cmd.trim() === "clear" || cmd.trim() === "cls") {
        setEntrees([]);
      } else {
        let out: ReactNode;
        const piege = estEmbauche(cmd) ? null : detecter(cmd);
        if (estEmbauche(cmd)) {
          out = <Embauche c={c} />;
        } else if (piege) {
          tentatives.current++;
          setSecousse(1);
          setTimeout(() => setSecousse(0), 550);
          out = <Naughty piege={piege} n={tentatives.current} c={c} />;
        } else {
          out = rendre(
            cmd,
            profilRef.current,
            { setP: setProfil, setLang, historique: () => [...histo.current].reverse() },
            c,
          );
        }
        setEntrees((e) => [...e, { id: idRef.current++, cmd, out }]);
      }
      setFrappe(null);
      occupe.current = false;
    },
    // c yalnız dile bağlı; dil değişince bileşen yeniden kurulur
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setProfil, setLang, lang],
  );

  const suivante = useCallback(() => {
    if (occupe.current) return;
    const t = file.current.shift();
    if (!t) {
      rapide.current = false;
      return;
    }
    occupe.current = true;
    if (!t.anime || reduit.current || rapide.current) terminer(t.cmd);
    else setFrappe({ cmd: t.cmd, n: 0 });
  }, [terminer]);

  const exec = useCallback(
    (cmd: string, anime = true) => {
      if (anime && cmd.trim()) histo.current.unshift(cmd);
      file.current.push({ cmd, anime });
      suivante();
    },
    [suivante],
  );

  // Harf harf yazma
  useEffect(() => {
    if (!frappe) return;
    if (frappe.n < frappe.cmd.length) {
      const t = setTimeout(() => setFrappe({ ...frappe, n: frappe.n + 1 }), 28 + Math.random() * 45);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => terminer(frappe.cmd), 180);
    return () => clearTimeout(t);
  }, [frappe, terminer]);

  // Sıradaki komut
  useEffect(() => {
    if (!frappe) suivante();
  }, [entrees, frappe, suivante]);

  // Bilgisayarda komut beklerken odak (telefonda klavye açılmasın)
  useEffect(() => {
    if (!frappe && file.current.length === 0 && window.matchMedia("(pointer: fine)").matches) {
      champ.current?.focus({ preventScroll: true });
    }
  }, [frappe, entrees]);

  // En alta kaydır
  useEffect(() => {
    const el = corps.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entrees, frappe]);

  // Pencere açılışı ve karşılama komutları (adreste ?cmd= varsa doğrudan o komut)
  useEffect(() => {
    reduit.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => setOuvert(true), reduit.current ? 0 : 60);
    const t2 = setTimeout(
      () => {
        if (profilInitial === "it") file.current.push({ cmd: n.profil("it"), anime: false });
        const sequence = cmdInitial ? [cmdInitial] : ["neofetch", n.profilTxt, "help"];
        sequence.forEach((x) => file.current.push({ cmd: x, anime: true }));
        suivante();
      },
      reduit.current ? 0 : 650,
    );
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animasyonu atla: kalan her şey bir anda görünür
  const passer = () => {
    if (!frappe && file.current.length === 0) return;
    rapide.current = true;
    if (frappe) terminer(frappe.cmd);
  };

  const anime = frappe !== null || file.current.length > 0;

  // Animasyon sırasında Esc ya da Enter: hepsini atla
  const passerRef = useRef(passer);
  passerRef.current = passer;
  useEffect(() => {
    if (!frappe) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") passerRef.current();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [frappe]);

  const valider = () => {
    const v = saisie;
    setSaisie("");
    histoPos.current = -1;
    if (v.trim()) histo.current.unshift(v);
    exec(v, false);
  };

  const tabuler = () => {
    const { valeur, options } = completer(saisie, c);
    if (options.length > 1) {
      setEntrees((e) => [
        ...e,
        {
          id: idRef.current++,
          cmd: saisie,
          out: (
            <div className="flex flex-wrap gap-x-5">
              {options.map((o) => (
                <Cmd key={o} c={o} />
              ))}
            </div>
          ),
        },
      ]);
    }
    setSaisie(valeur);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      valider();
    } else if (e.key === "Tab") {
      e.preventDefault();
      tabuler();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (histoPos.current < histo.current.length - 1) histoPos.current++;
      setSaisie(histo.current[histoPos.current] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histoPos.current > -1) histoPos.current--;
      setSaisie(histoPos.current === -1 ? "" : histo.current[histoPos.current]);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      exec("clear", false);
    } else if (e.key === "Escape") {
      passer();
    }
  };

  const invite = (
    <span className="shrink-0 whitespace-pre">
      <G>{c.identite.nomAscii}@liege</G>
      <M>:</M>
      <span className="text-[var(--blue)]">~</span>
      <M>$ </M>
    </span>
  );

  const q = profil === "it" ? "?p=it" : "";

  return (
    <ExecCtx.Provider value={exec}>
      <div className="flex min-h-[100dvh] items-center justify-center p-2 sm:p-6">
        <div
          className={`flex h-[calc(100dvh-1rem)] sm:h-[calc(100dvh-3rem)] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)] shadow-2xl shadow-black/60 transition-all duration-500 ease-out ${secousse ? "secousse" : ""} ${
            ouvert ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          {/* başlık çubuğu */}
          <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-xs">
            <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex-1 truncate text-center text-[var(--muted)]">
              {c.identite.nomAscii}@liege: ~ — {c.ui.profil} {profil}
            </div>
            {anime && (
              <button onClick={passer} className="shrink-0 text-[var(--muted)] hover:text-[var(--fg)]">
                {c.ui.passer} ⏭
              </button>
            )}
            <div className="flex shrink-0 items-center gap-0.5" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <Link
                  key={l}
                  href={chemin(l, "/") + q}
                  hrefLang={l}
                  aria-current={l === lang ? "true" : undefined}
                  className={`rounded px-1.5 py-0.5 uppercase ${
                    l === lang ? "bg-white/10 text-[var(--fg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {l}
                </Link>
              ))}
            </div>
            <Link
              href={chemin(lang, "/classique") + q}
              className="shrink-0 rounded-md bg-[var(--green)] px-3 py-1.5 font-sans text-xs font-semibold text-[var(--bg)] shadow-sm transition hover:brightness-110 sm:text-sm"
            >
              <span aria-hidden="true">☰ </span>
              {c.ui.vueClassique}
            </Link>
          </div>

          {/* içerik */}
          <div
            ref={corps}
            onClick={() => {
              if (!window.getSelection()?.toString()) champ.current?.focus({ preventScroll: true });
            }}
            className="flex-1 overflow-y-auto px-3 py-3 text-sm sm:px-5 sm:text-[15px] leading-relaxed"
            aria-live="polite"
          >
            <div className="mb-3 text-[var(--muted)] text-xs">
              Last login: {new Date().toLocaleDateString(DATE_LOCALE[lang])} on ttys001 · {c.ui.bienvenue(c.identite.nom)}
            </div>

            {entrees.map((e) => (
              <div key={e.id} className="mb-4">
                <div className="flex">
                  {invite}
                  <span className="break-all">{e.cmd}</span>
                </div>
                {e.out && <div className="mt-1">{e.out}</div>}
              </div>
            ))}

            {frappe ? (
              <div className="flex">
                {invite}
                <span className="cursor">{frappe.cmd.slice(0, frappe.n)}</span>
              </div>
            ) : (
              <div className="flex items-center">
                {invite}
                <input
                  ref={champ}
                  value={saisie}
                  onChange={(e) => setSaisie(e.target.value)}
                  onKeyDown={onKey}
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="send"
                  aria-label="Command"
                  placeholder={entrees.length > 0 && !saisie ? c.ui.placeholder : ""}
                  className="min-w-0 flex-1 bg-transparent text-[var(--fg)] caret-[var(--green)] outline-none placeholder:text-[var(--muted)]/50"
                />
              </div>
            )}
          </div>

          {/* tıklanabilir kısayollar: telefonda daha büyük */}
          <div className="flex gap-2 overflow-x-auto border-t border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm sm:text-xs">
            {raccourcis(c).map((x) => (
              <button
                key={x}
                type="button"
                onClick={() => exec(x)}
                className="shrink-0 rounded border border-[var(--line)] px-3 py-1.5 text-[var(--muted)] hover:border-[var(--green)] hover:text-[var(--green)] sm:px-2.5 sm:py-1"
              >
                {x}
              </button>
            ))}
            <button
              type="button"
              onClick={() => exec(n.profil(profil === "data" ? "it" : "data"))}
              className="shrink-0 rounded border border-[var(--line)] px-3 py-1.5 text-[var(--yellow)] hover:border-[var(--yellow)] sm:px-2.5 sm:py-1"
            >
              {n.profil(profil === "data" ? "it" : "data")}
            </button>
          </div>
        </div>
      </div>
    </ExecCtx.Provider>
  );
}
