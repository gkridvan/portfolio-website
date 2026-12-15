import { NextResponse, type NextRequest } from "next/server";

// Fransızca kökte (/, /classique, /projets/...) kalır; içeride /fr/... sayfasına yönlenir.
// /en ve /nl kendi adresleriyle çalışır. /fr/... yazılırsa köke yönlendirilir.
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const m = pathname.match(/^\/(fr|en|nl)(\/|$)/);

  if (m?.[1] === "fr" && !pathname.includes("opengraph-image")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  // /fr/opengraph-image önizleme görseli olduğu gibi sunulur
  if (m) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Next dosyaları, PDF/görseller (nokta içeren yollar) ve CV baskı sayfası hariç.
  matcher: ["/((?!_next|cv-a4|.*\\..*).*)"],
};
