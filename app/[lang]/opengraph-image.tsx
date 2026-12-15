import { ImageResponse } from "next/og";
import { LANGS, type Lang, contenu } from "@/content/profile";

// LinkedIn / e-posta paylaşımında görünen önizleme kartı (1200×630), dile göre.
export const alt = "Rıdvan Gök · Data & IT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = contenu((LANGS.includes(lang as Lang) ? lang : "fr") as Lang);
  const ligne = (cmd: string) => (
    <div style={{ display: "flex", fontSize: 30 }}>
      <span style={{ color: "#3fb950" }}>ridvan@liege</span>
      <span style={{ color: "#8b949e" }}>:</span>
      <span style={{ color: "#58a6ff" }}>~</span>
      <span style={{ color: "#8b949e" }}>$&nbsp;</span>
      <span style={{ color: "#c9d1d9" }}>{cmd}</span>
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0d1117",
          padding: 48,
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            border: "2px solid #30363d",
            borderRadius: 16,
            background: "#0d1117",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 24px", background: "#161b22" }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#ff5f57" }} />
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#febc2e" }} />
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#28c840" }} />
            <div style={{ display: "flex", marginLeft: 24, color: "#8b949e", fontSize: 24 }}>ridvan-gok.eu</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, padding: "40px 48px" }}>
            {ligne("whoami")}
            <div style={{ display: "flex", fontSize: 76, fontWeight: 700, color: "#ffffff" }}>Rıdvan Gök</div>
            <div style={{ display: "flex", fontSize: 40, color: "#3fb950" }}>
              {c.titres.data.titre} · {c.titres.it.titre}
            </div>
            <div style={{ display: "flex", fontSize: 28, color: "#8b949e" }}>
              Power BI · Python · SQL · Odoo / ERP · Linux · {c.identite.ville}
            </div>
            <div style={{ display: "flex", marginTop: 12 }}>{ligne("ls cv")}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
