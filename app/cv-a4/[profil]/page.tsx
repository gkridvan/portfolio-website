import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Rich from "@/components/Rich";
import { PROFILS, type Profil, contenu, pour } from "@/content/profile";
import { icones } from "./icones";
import s from "./cv.module.css";

// Bu sayfa yalnız PDF üretmek için: `npm run cv`. Arama motorlarına kapalı.
export const metadata: Metadata = { title: "CV · Rıdvan Gök", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return PROFILS.map((profil) => ({ profil }));
}

function Ico({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default async function CvPage({ params }: { params: Promise<{ profil: string }> }) {
  const { profil } = await params;
  if (!PROFILS.includes(profil as Profil)) notFound();
  const p = profil as Profil;
  // CV'ler yalnız Fransızca
  const { chiffres, competences, experiences, formation, identite, langues, profilTexte, projetsPersoCV, titres } = contenu("fr");
  const t = titres[p];
  const perso = projetsPersoCV[p];

  return (
    <div className={`${s.root} ${p === "it" ? s.it : ""}`}>
      <style>{"@page { size: A4; margin: 0; }"}</style>
      <aside className={s.aside}>
        <div className={s.name}>{identite.nom}</div>
        <div className={s.headline}>
          {t.titre}
          <span>{t.sous}</span>
        </div>

        <h2>Contact</h2>
        <ul className={s.contact}>
          <li><Ico d={icones.lieu} />{identite.ville}</li>
          {p === "it" && <li><Ico d={icones.permis} />{identite.permis}</li>}
          <li><Ico d={icones.tel} />{identite.telephone}</li>
          <li><Ico d={icones.email} /><a href={`mailto:${identite.email}`}>{identite.email}</a></li>
          <li><Ico d={icones.web} /><a href={`https://www.${identite.site}${p === "it" ? "/?p=it" : ""}`}>{identite.site}</a></li>
          <li><Ico d={icones.linkedin} /><a href={identite.linkedin}>{identite.linkedin.replace("https://www.", "").replace(/\/$/, "")}</a></li>
          <li><Ico d={icones.github} /><a href={identite.github}>{identite.github.replace("https://", "")}</a></li>
        </ul>

        <h2>Compétences</h2>
        {competences[p].map((g) => (
          <div key={g.groupe} className={s.skillGroup}>
            <b>{g.groupe}</b>
            <div className={s.tags}>{g.items.map((i) => <span key={i}>{i}</span>)}</div>
          </div>
        ))}

        <h2>Langues</h2>
        {langues.map((l) => (
          <div key={l.langue} className={s.lang}>
            <div className={s.row}>{l.langue} <em>{l.niveau}</em></div>
            <div className={s.bar}><i style={{ width: `${l.pct}%` }} /></div>
          </div>
        ))}

        <h2>Formation</h2>
        {formation.map((f) => (
          <div key={f.titre} className={s.edu}>
            <b>{f.titre}</b>
            <small>{f.lieu}</small>
          </div>
        ))}
      </aside>

      <main className={s.main}>
        <section>
          <h2>Profil</h2>
          <p className={s.profile}><Rich text={profilTexte[p]} /></p>
        </section>

        <section>
          <h2>Expérience</h2>
          <div className={s.kpis}>
            {chiffres[p].map((c) => (
              <div key={c.label} className={s.kpi}><b>{c.n}</b><span>{c.label}</span></div>
            ))}
          </div>
          <div className={s.timeline}>
            {experiences.map((e) => (
              <div key={e.id} className={`${s.job} ${e.actuel ? s.current : ""}`}>
                <div className={s.jobHead}>
                  <div className={s.jobTitle}>{e.poste}</div>
                  <div className={s.dates}>{e.dates}</div>
                </div>
                <div className={s.org}><Rich text={pour(e.org, p)} /></div>
                <ul>
                  {pour(e.points, p).map((pt) => <li key={pt}><Rich text={pt} /></li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {perso.length > 0 && (
          <section>
            <h2>Projets techniques personnels</h2>
            <div className={s.projects}>
              <ul>{perso.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
