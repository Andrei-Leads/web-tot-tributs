import { NextResponse, type NextRequest } from "next/server";

/**
 * Idioma en la misma URL (ysst, 9-dic-2026): la cookie `idioma` (la pone el selector ES | CA)
 * decide si `/servicios` se sirve desde `app/[lang]` como `/es/servicios` o `/ca/servicios`. Sin
 * cookie, castellano. Las rutas con prefijo no se publican: `/ca/…` escrito a mano da 404.
 */
export function proxy(request: NextRequest) {
  const idioma = request.cookies.get("idioma")?.value === "ca" ? "ca" : "es";
  const url = request.nextUrl.clone();
  url.pathname = `/${idioma}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Todo menos lo interno de Next, robots, sitemap, favicon y los archivos de `public/` (con extensión).
  matcher: ["/((?!_next/|robots\\.txt|sitemap\\.xml|favicon\\.ico|.*\\.[a-z0-9]+$).*)"],
};
