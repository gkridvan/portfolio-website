import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono" });
const sans = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ridvan-gok.eu"),
  title: "Rıdvan Gök · Data & IT",
  description:
    "Rıdvan Gök, Liège : Data & BI, Odoo / ERP et gestion IT pour PME. Projets, parcours et CV.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${mono.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
