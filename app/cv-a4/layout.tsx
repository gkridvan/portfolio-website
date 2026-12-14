import "../globals.css";
import { mono, sans } from "../fonts";

// CV baskı sayfalarının kök düzeni (CV'ler Fransızca).
export default function CvLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${mono.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
