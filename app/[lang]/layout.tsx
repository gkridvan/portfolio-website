import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, type Lang, contenu } from "@/content/profile";
import "../globals.css";
import { mono, sans } from "../fonts";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const { ui } = contenu(lang as Lang);
  return {
    metadataBase: new URL("https://ridvan-gok.eu"),
    title: ui.meta.titre,
    description: ui.meta.description,
    alternates: {
      canonical: lang === "fr" ? "/" : `/${lang}`,
      languages: { fr: "/", en: "/en", nl: "/nl", "x-default": "/" },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  return (
    <html lang={lang} className={`${mono.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
