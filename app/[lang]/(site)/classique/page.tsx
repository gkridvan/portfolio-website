import { langOu404 } from "@/lib/lang";
import Link from "next/link";
import Prompt from "@/components/Prompt";
import Rich from "@/components/Rich";
import { PROFILS, type Lang, type Profil, chemin, contenu, pour } from "@/content/profile";

function hash(s: string) {
  let h = 5381;
  for (const c of s) h = (h * 33) ^ c.charCodeAt(0);
  return (h >>> 0).toString(16).padStart(7, "0").slice(0, 7);
}

const statutCouleur: Record<string, string> = {
  live: "text-[var(--green)]",
  prod: "text-[var(--green)]",
  wip: "text-[var(--yellow)]",
  done: "text-[var(--muted)]",
};

export default async function Classique({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ p?: string }>;
}) {
  const lang = langOu404((await params).lang);
  const { p: brut } = await searchParams;
  const { chiffres, competences, cvFichiers, experiences, formation, identite, langues, profilTexte, projets, titres, ui } = contenu(lang);
  const tc = ui.terminal.cmd;
  const base = chemin(lang, "/classique");
  const p: Profil = brut === "it" ? "it" : "data";
  const t = titres[p];
  const liste = projets.filter((x) => x.profils.includes(p));

  return (
    <div className="space-y-20 pt-12">
      {/* whoami */}
      <section className="space-y-5">
        <Prompt cmd="whoami" as="p" />
        <div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">{identite.nom}</h1>
          <p className="mt-2 text-lg sm:text-xl text-[var(--green)]">{t.titre}</p>
          <p className="text-sm text-[var(--muted)]">
            {t.sous} · {identite.ville}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="Profil">
          <span className="text-[var(--muted)]">--{ui.profil}=</span>
          {PROFILS.map((x) => (
            <Link
              key={x}
              href={x === "data" ? base : `${base}?p=${x}`}
              scroll={false}
              aria-current={x === p ? "true" : undefined}
              className={`rounded border px-3 py-1 ${
                x === p
                  ? "border-[var(--green)] bg-[var(--green)]/10 text-[var(--green)]"
                  : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {ui.profilLabel[x]}
            </Link>
          ))}
        </div>

        <Prompt cmd={`cat ${tc.profilTxt}`} as="p" />
        <p className="prose-sans max-w-3xl text-[15px] leading-relaxed text-[var(--fg)]">
          <Rich text={profilTexte[p]} strongClass="text-white font-semibold" />
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {chiffres[p].map((c) => (
            <div key={c.label} className="rounded border border-[var(--line)] bg-[var(--panel)] p-3">
              <div className="text-2xl font-bold text-white">{c.n}</div>
              <div className="prose-sans text-xs text-[var(--muted)]">{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* projets */}
      <section className="space-y-5">
        <Prompt cmd={`ls ${tc.projets}/ --${ui.profil}=${p}`} id="projets" />
        <div className="grid gap-4 sm:grid-cols-2">
          {liste.map((x) => (
            <Link
              key={x.slug}
              href={chemin(lang, `/projets/${x.slug}`) + (p === "it" ? "?p=it" : "")}
              className="group flex flex-col rounded border border-[var(--line)] bg-[var(--panel)] p-4 transition-colors hover:border-[var(--green)]"
            >
              <div className="flex items-baseline justify-between gap-3 text-xs text-[var(--muted)]">
                <span>drwxr-xr-x {x.annee}</span>
                {x.statut && <span className={statutCouleur[x.statut]}>● {ui.statuts[x.statut]}</span>}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-[var(--blue)] group-hover:underline">{x.titre}/</h3>
              <p className="prose-sans mt-1 flex-1 text-sm leading-relaxed text-[var(--fg)]">{x.resume}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {x.stack.map((s) => (
                  <span key={s} className="rounded bg-white/5 px-2 py-0.5 text-xs text-[var(--muted)]">
                    {s}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* parcours */}
      <section className="space-y-5">
        <Prompt cmd="git log parcours" id="parcours" />
        <ol className="space-y-8">
          {experiences.map((e) => (
            <li key={e.id} className="border-l border-[var(--line)] pl-5">
              <div className="text-sm">
                <span className="text-[var(--yellow)]">commit {hash(e.id)}</span>
                {e.actuel && <span className="text-[var(--green)]"> (HEAD)</span>}
                <span className="text-[var(--muted)]"> · {e.dates}</span>
              </div>
              <h3 className="mt-1 text-lg font-semibold text-white">{e.poste}</h3>
              <p className="prose-sans text-sm text-[var(--muted)]">
                <Rich text={pour(e.org, p)} strongClass="text-[var(--fg)] font-medium" />
              </p>
              <ul className="prose-sans mt-2 space-y-1.5 text-[15px] leading-relaxed">
                {pour(e.points, p).map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-[var(--green)]">+</span>
                    <span>
                      <Rich text={pt} strongClass="text-white font-semibold" />
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* compétences */}
      <section className="space-y-5">
        <Prompt cmd={`cat ${tc.competencesJson}`} id="competences" />
        <pre className="overflow-x-auto rounded border border-[var(--line)] bg-[var(--panel)] p-4 text-sm leading-relaxed whitespace-pre-wrap">
          <span className="text-[var(--muted)]">{"{"}</span>
          {"\n"}
          {competences[p].map((g, i) => (
            <span key={g.groupe}>
              {"  "}
              <span className="text-[var(--blue)]">&quot;{g.groupe}&quot;</span>
              <span className="text-[var(--muted)]">: [</span>
              {g.items.map((it, j) => (
                <span key={it}>
                  <span className="text-[var(--green)]">&quot;{it}&quot;</span>
                  {j < g.items.length - 1 && <span className="text-[var(--muted)]">, </span>}
                </span>
              ))}
              <span className="text-[var(--muted)]">]{i < competences[p].length - 1 ? "," : ""}</span>
              {"\n"}
            </span>
          ))}
          <span className="text-[var(--muted)]">{"}"}</span>
        </pre>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded border border-[var(--line)] p-4">
            <div className="mb-3 text-sm text-[var(--muted)]"># {ui.sections.langues}</div>
            <ul className="space-y-2 text-sm">
              {langues.map((l) => (
                <li key={l.langue}>
                  <div className="flex justify-between">
                    <span>{l.langue}</span>
                    <span className="text-[var(--muted)]">{l.niveau}</span>
                  </div>
                  <div className="mt-1 h-1 rounded bg-white/10">
                    <div className="h-1 rounded bg-[var(--green)]" style={{ width: `${l.pct}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-[var(--line)] p-4">
            <div className="mb-3 text-sm text-[var(--muted)]"># {ui.sections.formation}</div>
            <ul className="space-y-3 text-sm">
              {formation.map((f) => (
                <li key={f.titre}>
                  <div className="text-white">{f.titre}</div>
                  <div className="text-xs text-[var(--muted)]">{f.lieu}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* cv */}
      <section className="space-y-5">
        <Prompt cmd="ls cv/" id="cv" />
        <div className="grid gap-3 sm:grid-cols-2">
          {PROFILS.map((x) => (
            <a
              key={x}
              href={cvFichiers[x].fichier}
              download
              className={`flex items-center justify-between rounded border p-4 hover:border-[var(--green)] ${
                x === p ? "border-[var(--green)]/60" : "border-[var(--line)]"
              }`}
            >
              <span>
                <span className="text-[var(--blue)]">{cvFichiers[x].fichier.split("/").pop()}</span>
                <span className="block text-xs text-[var(--muted)]">{cvFichiers[x].label} · {ui.cvNote}</span>
              </span>
              <span className="text-[var(--green)]">↓</span>
            </a>
          ))}
        </div>
      </section>

      {/* contact */}
      <section className="space-y-5">
        <Prompt cmd="contact --list" id="contact" />
        <ul className="space-y-2 text-sm sm:text-base">
          <li>
            <span className="inline-block w-24 text-[var(--muted)]">{ui.contact.email}</span>
            <a className="text-[var(--blue)] hover:underline" href={`mailto:${identite.email}`}>
              {identite.email}
            </a>
          </li>
          <li>
            <span className="inline-block w-24 text-[var(--muted)]">{ui.contact.linkedin}</span>
            <a className="text-[var(--blue)] hover:underline" href={identite.linkedin}>
              {identite.linkedin.replace("https://www.", "").replace(/\/$/, "")}
            </a>
          </li>
          <li>
            <span className="inline-block w-24 text-[var(--muted)]">{ui.contact.github}</span>
            <a className="text-[var(--blue)] hover:underline" href={identite.github}>
              {identite.github.replace("https://", "")}
            </a>
          </li>
          <li>
            <span className="inline-block w-24 text-[var(--muted)]">{ui.contact.lieu}</span>
            {identite.ville} · {identite.permis}
          </li>
        </ul>
        <Prompt cmd="" as="p" cursor />
      </section>
    </div>
  );
}
