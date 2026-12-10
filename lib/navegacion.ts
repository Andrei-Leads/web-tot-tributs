import type { Ancla } from "@andrei-leads/core";

import { textosDe, type Idioma } from "@/lib/diccionario";

/** Menú: Servicios · El despacho · Contacto. */
export function menu(idioma: Idioma = "es"): Ancla[] {
  const tx = textosDe(idioma);
  return [
    { href: "/servicios", texto: tx.servicios },
    { href: "/empresa", texto: tx.despacho },
    { href: "/contacto", texto: tx.contacto },
  ];
}
