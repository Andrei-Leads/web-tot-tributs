import { mensajeGeneral, mensajeServicio, minusculaInicial, type Servicio, type SiteConfig } from "@andrei-leads/core";

import { textosDe, type Idioma } from "@/lib/diccionario";

/** Mensaje de WhatsApp general (solo se usa si hay `contacto.whatsapp`). */
export function mensajeInicio(contacto: Pick<SiteConfig["contacto"], "mensajeWhatsapp">, idioma: Idioma = "es"): string {
  return mensajeGeneral(contacto, textosDe(idioma).mensajeGeneral);
}

/** Ficha de servicio: `mensajeWhatsapp` del servicio o «Hola, quería información sobre…». */
export function mensajeDeServicio(servicio: Pick<Servicio, "titulo" | "mensajeWhatsapp">, idioma: Idioma = "es"): string {
  return mensajeServicio(servicio, (t) => textosDe(idioma).mensajeServicio(minusculaInicial(t)));
}

export function mensajeNoEncontrada(idioma: Idioma = "es"): string {
  return textosDe(idioma).mensajeNoEncontrada;
}
