// İki CV'yi PDF olarak üretir: content/profile.ts → /cv-a4/{data,it} → public/cv/*.pdf
// Kullanım: önce `npm run dev` (ya da `npm start`), sonra başka bir terminalde `npm run cv`.
// Adres farklıysa: CV_BASE=http://localhost:3001 npm run cv
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.CV_BASE ?? "http://localhost:3000";
const OUT = resolve("public/cv");
// Bulunursa PDF'ler kişisel CV klasörüne de kopyalanır.
const KOPYA = resolve("../ben/01_cv/guncel");

const CVS = [
  { profil: "data", fichier: "Ridvan_Gok_CV_Data-BI_FR.pdf", kopya: "Ridvan_Gok_CV_Data-BI_FR_modern.pdf" },
  { profil: "it", fichier: "Ridvan_Gok_CV_Gestionnaire-IT_FR.pdf", kopya: "Ridvan_Gok_CV_Gestionnaire-IT_FR.pdf" },
];

const tarayicilar = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];
const tarayici = tarayicilar.find(existsSync);
if (!tarayici) {
  console.error("Edge ya da Chrome bulunamadı.");
  process.exit(1);
}

try {
  const r = await fetch(`${BASE}/cv-a4/data`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
} catch (e) {
  console.error(`${BASE} yanıt vermiyor (${e.message}). Önce \`npm run dev\` çalıştır.`);
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
for (const cv of CVS) {
  const hedef = resolve(OUT, cv.fichier);
  execFileSync(tarayici, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=5000",
    `--print-to-pdf=${hedef}`,
    `${BASE}/cv-a4/${cv.profil}`,
  ], { stdio: "ignore" });
  console.log(`✓ ${cv.fichier} (${Math.round(statSync(hedef).size / 1024)} KB)`);
  if (existsSync(KOPYA)) copyFileSync(hedef, resolve(KOPYA, cv.kopya));
}
if (existsSync(KOPYA)) console.log(`↳ kopyalar: ${KOPYA}`);
