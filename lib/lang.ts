import { notFound } from "next/navigation";
import { LANGS, type Lang } from "@/content/profile";

/** Adresteki dil geçerli değilse 404 (ör. /favicon.ico). */
export function langOu404(l: string): Lang {
  if (!LANGS.includes(l as Lang)) notFound();
  return l as Lang;
}
