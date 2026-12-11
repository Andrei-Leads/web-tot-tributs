import Image from "next/image";
import type { SiteConfig } from "@andrei-leads/core";

import { BotonesContacto } from "@/components/Botones";
import { IconoPin, IconoReloj } from "@/components/Iconos";
import { horarioDe } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";
import { mensajeInicio } from "@/lib/mensajes";

/**
 * Hero: titular en serif con su lema («Una pequeña gestoría…», de su web) y, a la derecha (debajo en
 * móvil), la foto del equipo en el despacho (`imagenesHero[0]`, del cliente) con la dirección encima.
 * Sin foto, el texto ocupa todo el ancho. La hoja de plazos está en su propia sección (Plazos.tsx).
 */
export async function Hero({ config }: { config: Pick<SiteConfig, "contacto" | "imagenesHero"> }) {
  const { idioma, tx } = await contexto();
  const { contacto } = config;
  const foto = config.imagenesHero[0];
  const horario = horarioDe(contacto.horario, idioma);
  return (
    <section className="contenedor grid items-center gap-10 pt-[clamp(28px,5vw,72px)] pb-[clamp(64px,8vw,112px)] lg:grid-cols-[1.05fr_1fr] lg:gap-14">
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
      {foto && (
        <figure className="entrar entrar-2 relative">
          <Image
            src={foto.src}
            alt={foto.alt}
            width={1600}
            height={1066}
            quality={90}
            preload
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="aspect-[4/3] w-full rounded-tarjeta object-cover object-[42%_50%] shadow-[0_30px_60px_-30px_rgb(16_26_43/0.45)] lg:aspect-[5/6]"
          />
          <figcaption className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2.5 rounded-full bg-superficie/95 py-2 pr-4 pl-3 text-[14px] shadow-sm backdrop-blur">
            <IconoPin tamano={17} className="flex-none text-acento" />
            <span>
              <span className="font-semibold">{tx.heroFotoPie}</span>
              <span className="text-texto-suave max-sm:hidden"> · {contacto.direccion.calle.split(",").slice(0, 2).join(",")}</span>
            </span>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
