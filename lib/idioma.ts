import { lang } from "next/root-params";
import type { SiteConfig } from "@andrei-leads/core";

import { esIdioma, textosDe, type Idioma } from "@/lib/diccionario";
import configEs from "@/site.config";
import configCa from "@/site.config.ca";

/**
 * Castellano y catalán en la misma URL (ysst, 9-dic-2026). El selector ES | CA guarda la cookie
 * `idioma` y `proxy.ts` reescribe cada petición a `/es/…` o `/ca/…` (`app/[lang]`): las dos versiones
 * son páginas estáticas y el visitante solo descarga la suya. Las legales (texto de core) y las
 * reseñas de Google se quedan en su idioma original.
 *
 * Solo para componentes de servidor (`next/root-params`).
 */
export async function idiomaActual(): Promise<Idioma> {
  const valor = await lang();
  return esIdioma(valor) ? valor : "es";
}

export function configDe(i: Idioma): SiteConfig {
  return i === "ca" ? configCa : configEs;
}

/** Idioma, textos y datos de la página que se está pintando. */
export async function contexto() {
  const idioma = await idiomaActual();
  return { idioma, tx: textosDe(idioma), config: configDe(idioma) };
}
