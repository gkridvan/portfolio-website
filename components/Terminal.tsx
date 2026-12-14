"use client";

import Link from "next/link";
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
import { ARTS, type Piege, detecter, rang } from "@/content/naughty";
import {
  type Profil,
  chiffres,
  competences,
  cvFichiers,
  experiences,
  formation,
  identite,
  langues,
  pour,
  profilTexte,
  projets,
  PROFILS,
  titres,
} from "@/content/profile";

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

function hash(s: string) {
  let h = 5381;
  for (const c of s) h = (h * 33) ^ c.charCodeAt(0);
  return (h >>> 0).toString(16).padStart(7, "0").slice(0, 7);
}

/* ------------------------------------------------------------------ */
/* Komutlar                                                            */

const AIDE: [string, string][] = [
  ["whoami", "qui je suis"],
  ["cat profil.txt", "mon profil en quelques lignes"],
  ["ls projets", "mes projets (cliquez pour ouvrir)"],
  ["git log", "mon parcours"],
  ["cat competences.json", "mes compétences"],
  ["langues", "les langues que je parle"],
  ["formation", "ma formation"],
  ["ls cv", "télécharger mon CV (PDF)"],
  ["contact", "me contacter"],
  ["profil it", "changer de profil : data ou it"],
  ["clear", "effacer l'écran"],
];

const NOMS = [
  "help", "whoami", "cat", "ls", "git", "langues", "formation", "contact", "profil", "clear", "open", "classique",
];

function rendre(brut: string, p: Profil, setP: (p: Profil) => void): ReactNode {
  const cmd = brut.trim().replace(/\s+/g, " ");
  const [nom, ...args] = cmd.split(" ");
  const arg = args.join(" ");

  switch (nom) {
    case "":
      return null;

    case "help":
    case "aide":
      return (
        <div>
          <div className="mb-2">
            Commandes disponibles <M>(tapez-les ou cliquez dessus)</M> :
          </div>
          <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]">
            {AIDE.map(([c, d]) => (
              <div key={c} className="contents">
                <Cmd c={c} />
                <M>{d}</M>
              </div>
            ))}
          </div>
        </div>
      );

    case "whoami": {
      const t = titres[p];
      return (
        <div>
          <div className="text-2xl sm:text-4xl font-bold text-white leading-tight">{identite.nom}</div>
          <div className="text-[var(--green)] text-lg">{t.titre}</div>
          <M>
            {t.sous} · {identite.ville}
          </M>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 max-w-3xl">
            {chiffres[p].map((c) => (
              <div key={c.label} className="border border-[var(--line)] px-3 py-2">
                <div className="text-xl font-bold text-white">{c.n}</div>
                <div className="prose-sans text-xs text-[var(--muted)]">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "about":
      return rendre("cat profil.txt", p, setP);

    case "cat": {
      if (arg === "profil.txt") {
        return (
          <p className="prose-sans max-w-3xl leading-relaxed">
            <Rich text={profilTexte[p]} strongClass="text-white font-semibold" />
          </p>
        );
      }
      if (arg === "competences.json") return rendre("competences", p, setP);
      if (arg.startsWith("projets/")) return rendre(`open ${arg.slice(8).replace(/\/(README\.md)?$/, "")}`, p, setP);
      if (!arg) return <M>cat : nom de fichier manquant. Essayez <Cmd c="cat profil.txt" /></M>;
      return <span>cat : {arg} : aucun fichier de ce nom</span>;
    }

    case "ls": {
      if (arg === "" || arg === "~" || arg === ".") {
        return (
          <div className="flex flex-wrap gap-x-6">
            <Cmd c="ls projets">projets/</Cmd>
            <Cmd c="ls cv">cv/</Cmd>
            <Cmd c="cat profil.txt" className="text-[var(--fg)]">profil.txt</Cmd>
            <Cmd c="cat competences.json" className="text-[var(--fg)]">competences.json</Cmd>
          </div>
        );
      }
      if (arg.startsWith("projets")) return rendre("projets", p, setP);
      if (arg.startsWith("cv")) return rendre("cv", p, setP);
      return <span>ls : impossible d&apos;accéder à &apos;{arg}&apos;</span>;
    }

    case "projets": {
      const liste = projets.filter((x) => x.profils.includes(p));
      return (
        <div>
          <M>total {liste.length} · profil {p} · cliquez sur un projet</M>
          <div className="mt-1 space-y-1">
            {liste.map((x) => (
              <div key={x.slug} className="flex flex-col sm:grid sm:grid-cols-[7rem_5.5rem_17rem_1fr] sm:items-baseline">
                <span className="hidden sm:inline"><M>drwxr-xr-x</M></span>
                <span className="hidden sm:inline"><M>{x.annee}</M></span>
                <span>
                  <Cmd c={`cat projets/${x.slug}`}>{x.slug}/</Cmd>
                </span>
                <span className="prose-sans text-sm text-[var(--muted)]">{x.titre}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "open": {
      const x = projets.find((y) => y.slug === arg);
      if (!x) {
        return (
          <span>
            projet introuvable : {arg || "?"}. Voir <Cmd c="ls projets" />
          </span>
        );
      }
      return (
        <div className="max-w-3xl space-y-2">
          <div>
            <W>
              <span className="text-xl font-bold">{x.titre}</span>
            </W>
            {x.statut && (
              <span className="ml-3 text-sm">
                <G>● {x.statut}</G>
              </span>
            )}
          </div>
          <p className="prose-sans leading-relaxed">{x.resume}</p>
          <div className="flex flex-wrap gap-1.5">
            {x.stack.map((s) => (
              <span key={s} className="bg-white/5 px-2 py-0.5 text-xs text-[var(--muted)]">
                {s}
              </span>
            ))}
          </div>
          <div>
            <span className="text-[var(--blue)]">## Contexte</span>
            <p className="prose-sans leading-relaxed">{x.contexte}</p>
          </div>
          <div>
            <span className="text-[var(--blue)]">## Réalisé</span>
            <ul className="prose-sans">
              {x.realise.map((r) => (
                <li key={r} className="flex gap-2">
                  <G>+</G>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="text-[var(--blue)]">## Résultat</span>
            <p className="prose-sans leading-relaxed">{x.resultat}</p>
          </div>
          <div className="flex flex-wrap gap-x-5 text-sm">
            {x.lien && (
              <a href={x.lien} target="_blank" rel="noreferrer" className="text-[var(--blue)] underline">
                {x.lien.replace("https://", "")} ↗
              </a>
            )}
            <Link href={`/projets/${x.slug}${p === "it" ? "?p=it" : ""}`} className="text-[var(--blue)] underline">
              page du projet ↗
            </Link>
            <Cmd c="ls projets">← tous les projets</Cmd>
          </div>
        </div>
      );
    }

    case "git":
    case "parcours": {
      if (nom === "git" && arg !== "log" && arg !== "log parcours") {
        return <span>git : &apos;{arg}&apos; n&apos;est pas une commande git. Essayez <Cmd c="git log" /></span>;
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
                <M>Date: </M>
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
              <M> · {cvFichiers[x].label} · PDF · cliquez pour télécharger</M>
            </div>
          ))}
        </div>
      );

    case "contact":
      return (
        <div className="space-y-0.5 whitespace-pre-wrap">
          <div>
            <M>email    </M>
            <a href={`mailto:${identite.email}`} className="text-[var(--blue)] underline">
              {identite.email}
            </a>
          </div>
          <div>
            <M>linkedin </M>
            <a href={identite.linkedin} target="_blank" rel="noreferrer" className="text-[var(--blue)] underline">
              {identite.linkedin.replace("https://www.", "").replace(/\/$/, "")}
            </a>
          </div>
          <div>
            <M>github   </M>
            <a href={identite.github} target="_blank" rel="noreferrer" className="text-[var(--blue)] underline">
              {identite.github.replace("https://", "")}
            </a>
          </div>
          <div>
            <M>lieu     </M>
            {identite.ville} · {identite.permis}
          </div>
        </div>
      );

    case "profil": {
      if (arg === "data" || arg === "it") {
        setP(arg);
        return (
          <div>
            <G>✓</G> profil → <W>{titres[arg].titre}</W>
            <div>
              <M>Les projets, le parcours et les compétences sont maintenant filtrés. </M>
              <Cmd c="whoami" />
            </div>
          </div>
        );
      }
      return (
        <div>
          profil actuel : <W>{p}</W> <M>({titres[p].titre})</M>
          <div>
            changer : <Cmd c="profil data" /> <M>·</M> <Cmd c="profil it" />
          </div>
        </div>
      );
    }

    case "classique":
      return (
        <span>
          Version sans terminal :{" "}
          <Link href={`/classique${p === "it" ? "?p=it" : ""}`} className="text-[var(--blue)] underline">
            /classique ↗
          </Link>
        </span>
      );

    case "exit":
      return (
        <span>
          Merci de votre visite ! <M>Un CV pour la route ? </M>
          <Cmd c="ls cv" />
        </span>
      );

    default:
      return (
        <span>
          {nom} : commande introuvable. Tapez <Cmd c="help" />
        </span>
      );
  }
}

/* ------------------------------------------------------------------ */

type Entree = { id: number; cmd: string; out: ReactNode };
type Tache = { cmd: string; anime: boolean };

const ACCUEIL = ["whoami", "cat profil.txt", "help"];
const RACCOURCIS = ["whoami", "ls projets", "git log", "cat competences.json", "ls cv", "contact", "help"];

function completer(v: string): string {
  if (!v.includes(" ")) {
    const m = NOMS.filter((n) => n.startsWith(v));
    return m.length === 1 ? m[0] + " " : v;
  }
  const cibles = [
    ...projets.map((x) => `cat projets/${x.slug}`),
    "cat profil.txt",
    "cat competences.json",
    "ls projets",
    "ls cv",
    "git log",
    "profil data",
    "profil it",
  ];
  const m = cibles.filter((c) => c.startsWith(v));
  return m.length === 1 ? m[0] : v;
}

/** Saldırı denemesine cevap: meme + mesaj + sayaç */
function Naughty({ piege, n }: { piege: Piege; n: number }) {
  return (
    <div className="naughty max-w-3xl border border-[#f85149]/60 bg-[#f85149]/10 p-3">
      <pre className="overflow-x-auto text-[11px] leading-tight text-[#f85149] sm:text-xs" aria-hidden="true">
        {ARTS[piege.art].replace(/^\n/, "")}
      </pre>
      <div className="mt-2 font-bold tracking-widest text-[#f85149]">⚠ NAUGHTY · {piege.nom}</div>
      <p className="prose-sans mt-1 leading-relaxed text-[var(--fg)]">{piege.message}</p>
      <div className="mt-2 text-xs text-[var(--muted)]">
        tentatives : <span className="text-[var(--yellow)]">{n}</span> · rang :{" "}
        <span className="text-[var(--yellow)]">{rang(n)}</span>
      </div>
      {n >= 3 && (
        <div className="mt-2">
          <G>Vous cherchez des failles ? Moi, je cherche un poste.</G> <Cmd c="ls cv" /> <M>·</M> <Cmd c="contact" />
        </div>
      )}
    </div>
  );
}

export default function Terminal({ profilInitial }: { profilInitial: Profil }) {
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

  const setProfil = useCallback((p: Profil) => {
    profilRef.current = p;
    setProfilState(p);
    const url = p === "it" ? "/?p=it" : "/";
    window.history.replaceState(null, "", url);
  }, []);

  const terminer = useCallback(
    (cmd: string) => {
      if (cmd.trim() === "clear") {
        setEntrees([]);
      } else {
        const piege = detecter(cmd);
        let out: ReactNode;
        if (piege) {
          tentatives.current++;
          setSecousse(1);
          setTimeout(() => setSecousse(0), 550);
          out = <Naughty piege={piege} n={tentatives.current} />;
        } else {
          out = rendre(cmd, profilRef.current, setProfil);
        }
        setEntrees((e) => [...e, { id: idRef.current++, cmd, out }]);
      }
      setFrappe(null);
      occupe.current = false;
    },
    [setProfil],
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
      file.current.push({ cmd, anime });
      suivante();
    },
    [suivante],
  );

  // Frappe lettre par lettre
  useEffect(() => {
    if (!frappe) return;
    if (frappe.n < frappe.cmd.length) {
      const t = setTimeout(() => setFrappe({ ...frappe, n: frappe.n + 1 }), 28 + Math.random() * 45);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => terminer(frappe.cmd), 180);
    return () => clearTimeout(t);
  }, [frappe, terminer]);

  // Commande suivante dans la file
  useEffect(() => {
    if (!frappe) suivante();
  }, [entrees, frappe, suivante]);

  // Focus sur ordinateur quand le terminal attend une commande (pas sur mobile : clavier)
  useEffect(() => {
    if (!frappe && file.current.length === 0 && window.matchMedia("(pointer: fine)").matches) {
      champ.current?.focus({ preventScroll: true });
    }
  }, [frappe, entrees]);

  // Défilement vers le bas
  useEffect(() => {
    const el = corps.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entrees, frappe]);

  // Ouverture de la fenêtre puis séquence d'accueil
  useEffect(() => {
    reduit.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => setOuvert(true), reduit.current ? 0 : 60);
    const t2 = setTimeout(
      () => {
        if (profilInitial === "it") file.current.push({ cmd: "profil it", anime: false });
        ACCUEIL.forEach((c) => file.current.push({ cmd: c, anime: true }));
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

  // Passer l'animation : tout ce qui reste s'affiche d'un coup
  const passer = () => {
    if (!frappe && file.current.length === 0) return;
    rapide.current = true;
    if (frappe) terminer(frappe.cmd);
  };

  const anime = frappe !== null || file.current.length > 0;

  // Animasyon sırasında Esc ya da Entrée: hepsini atla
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

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      valider();
    } else if (e.key === "Tab") {
      e.preventDefault();
      setSaisie((v) => completer(v));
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
      <G>{identite.nomAscii}@liege</G>
      <M>:</M>
      <span className="text-[var(--blue)]">~</span>
      <M>$ </M>
    </span>
  );

  return (
    <ExecCtx.Provider value={exec}>
      <div className="flex min-h-[100dvh] items-center justify-center p-2 sm:p-6">
        <div
          className={`flex h-[calc(100dvh-1rem)] sm:h-[calc(100dvh-3rem)] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)] shadow-2xl shadow-black/60 transition-all duration-500 ease-out ${secousse ? "secousse" : ""} ${
            ouvert ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          {/* barre de titre */}
          <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-xs">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex-1 truncate text-center text-[var(--muted)]">
              {identite.nomAscii}@liege: ~ — profil {profil}
            </div>
            {anime && (
              <button onClick={passer} className="shrink-0 text-[var(--muted)] hover:text-[var(--fg)]">
                passer ⏭
              </button>
            )}
            <Link
              href={`/classique${profil === "it" ? "?p=it" : ""}`}
              className="shrink-0 rounded-md bg-[var(--green)] px-3 py-1.5 font-sans text-xs font-semibold text-[var(--bg)] shadow-sm transition hover:brightness-110 sm:text-sm"
            >
              <span aria-hidden="true">☰ </span>Vue classique
            </Link>
          </div>

          {/* contenu */}
          <div
            ref={corps}
            onClick={() => {
              if (!window.getSelection()?.toString()) champ.current?.focus({ preventScroll: true });
            }}
            className="flex-1 overflow-y-auto px-3 py-3 text-sm sm:px-5 sm:text-[15px] leading-relaxed"
            aria-live="polite"
          >
            <div className="mb-3 text-[var(--muted)] text-xs">
              Last login: {new Date().toLocaleDateString("fr-BE")} on ttys001 · Bienvenue sur le portfolio de {identite.nom}.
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
                  aria-label="Commande"
                  placeholder={entrees.length > 0 && !saisie ? "tapez une commande ou cliquez…" : ""}
                  className="min-w-0 flex-1 bg-transparent text-[var(--fg)] caret-[var(--green)] outline-none placeholder:text-[var(--muted)]/50"
                />
              </div>
            )}
          </div>

          {/* raccourcis cliquables */}
          <div className="flex gap-2 overflow-x-auto border-t border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-xs">
            {RACCOURCIS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => exec(c)}
                className="shrink-0 rounded border border-[var(--line)] px-2.5 py-1 text-[var(--muted)] hover:border-[var(--green)] hover:text-[var(--green)]"
              >
                {c}
              </button>
            ))}
            <button
              type="button"
              onClick={() => exec(profil === "data" ? "profil it" : "profil data")}
              className="shrink-0 rounded border border-[var(--line)] px-2.5 py-1 text-[var(--yellow)] hover:border-[var(--yellow)]"
            >
              profil {profil === "data" ? "it" : "data"}
            </button>
          </div>
        </div>
      </div>
    </ExecCtx.Provider>
  );
}
