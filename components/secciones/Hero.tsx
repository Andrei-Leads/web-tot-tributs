import type { SiteConfig } from "@andrei-leads/core";

import { BotonesContacto } from "@/components/Botones";
import { IconoReloj } from "@/components/Iconos";
import { Calendario } from "@/components/secciones/Calendario";
import { horarioDe } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";
import { mensajeInicio } from "@/lib/mensajes";

/**
 * Hero tipográfico: titular en serif a gran tamaño con su lema («Una pequeña gestoría…», de su web)
 * y, a la derecha, la hoja de próximos plazos. Sin foto: la promesa es el orden, no una imagen.
 */
export async function Hero({ contacto }: { contacto: SiteConfig["contacto"] }) {
  const { idioma, tx } = await contexto();
  const horario = horarioDe(contacto.horario, idioma);
  return (
    <section className="contenedor grid items-center gap-12 pt-[clamp(32px,6vw,88px)] pb-[clamp(64px,8vw,112px)] lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div className="entrar">
        <p className="antetitulo">{tx.heroAntetitulo}</p>
        <h1 className="titular mt-6 text-display">
          {tx.heroTitulo.map((linea, i) => (
            <span key={linea} className={i === tx.heroTitulo.length - 1 ? "block text-primario italic" : "block"}>
              {linea}
            </span>
          ))}
        </h1>
        <p className="mt-8 max-w-[34ch] font-titulo text-[clamp(1.35rem,1.1rem+0.9vw,1.75rem)] leading-snug text-texto">{tx.heroLema}</p>
        <p className="mt-4 max-w-[52ch] text-texto-suave text-pretty">{tx.heroTexto}</p>
        <BotonesContacto contacto={contacto} mensaje={mensajeInicio(contacto, idioma)} className="mt-9" />
        <p className="mt-6 flex items-start gap-2.5 text-[15px] text-texto-suave">
          <IconoReloj tamano={18} className="mt-0.5 flex-none text-acento" />
          <span>
            {horario.map((l) => (
              <span key={l.dias}>
                {l.dias}, <span className="cifras">{l.horas}</span>.{" "}
              </span>
            ))}
            {tx.tardesCita}.
          </span>
        </p>
      </div>
      <Calendario className="entrar entrar-2" />
    </section>
  );
}
