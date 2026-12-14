import Link from "next/link";
import { LANGS, type Lang, chemin } from "@/content/profile";

/** FR · EN · NL seçici. `path` dilden bağımsız yol (ör. "/classique"), `query` korunur. */
export default function LangSwitch({
  lang,
  path,
  query = "",
  className = "",
}: {
  lang: Lang;
  path: string;
  query?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-1 ${className}`} role="group" aria-label="Language">
      {LANGS.map((l) => (
        <Link
          key={l}
          href={chemin(l, path) + query}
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
  );
}
