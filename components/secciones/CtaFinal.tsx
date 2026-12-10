import type { SiteConfig } from "@andrei-leads/core";

import { BotonesContacto } from "@/components/Botones";
import { contexto } from "@/lib/idioma";
import { mensajeInicio } from "@/lib/mensajes";

/** Cierre en tinta antes del pie: una pregunta y Llamar (+ WhatsApp si existe). */
export async function CtaFinal({ contacto, titulo, texto, mensaje }: { contacto: SiteConfig["contacto"]; titulo?: string; texto?: string; mensaje?: string }) {
  const { idioma, tx } = await contexto();
  return (
    <section data-oscuro aria-labelledby="cta-titulo" className="bg-primario text-white">
      <div className="contenedor flex flex-col gap-8 py-[clamp(56px,7vw,96px)] lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="cta-titulo" className="titular text-[clamp(2.2rem,1.6rem+2.6vw,3.8rem)]">
            {titulo ?? tx.ctaTitulo}
          </h2>
          <p className="mt-4 max-w-[46ch] text-white/80">{texto ?? tx.ctaTexto}</p>
        </div>
        <BotonesContacto contacto={contacto} mensaje={mensaje ?? mensajeInicio(contacto, idioma)} tono="oscuro" />
      </div>
    </section>
  );
}
