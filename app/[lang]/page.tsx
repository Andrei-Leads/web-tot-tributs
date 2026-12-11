import Link from "next/link";

import { IconoFlecha } from "@/components/Iconos";
import { CtaFinal } from "@/components/secciones/CtaFinal";
import { Donde } from "@/components/secciones/Donde";
import { Equipo } from "@/components/secciones/Equipo";
import { Hero } from "@/components/secciones/Hero";
import { ListaServicios } from "@/components/secciones/ListaServicios";
import { Proceso } from "@/components/secciones/Proceso";
import { Plazos } from "@/components/secciones/Plazos";
import { Publicos } from "@/components/secciones/Publicos";
import { contexto } from "@/lib/idioma";

/**
 * Inicio: hero con la foto del despacho → para quién → servicios (índice) → próximos plazos → equipo →
 * cómo trabajamos →
 * dónde estamos (mapa) → llamada final.
 */
export default async function Inicio() {
  const { tx, config } = await contexto();
  return (
    <>
      <Hero config={config} />
      <Publicos servicios={config.servicios} />

      <section aria-labelledby="servicios-titulo" className="contenedor seccion">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="antetitulo">{tx.serviciosAntetitulo}</p>
            <h2 id="servicios-titulo" className="h2 mt-5">
              {tx.serviciosTitulo}
            </h2>
            <p className="mt-4 max-w-[48ch] text-texto-suave">{tx.serviciosTexto}</p>
          </div>
          <Link href="/servicios" className="enlace-flecha">
            {tx.todosServicios}
            <IconoFlecha tamano={18} />
          </Link>
        </div>
        <ListaServicios servicios={config.servicios} className="mt-12" />
      </section>

      <Plazos />

      <section aria-labelledby="equipo-titulo" className="border-y border-borde bg-superficie">
        <div className="contenedor seccion grid gap-12 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="antetitulo">{tx.equipoAntetitulo}</p>
            <h2 id="equipo-titulo" className="h2 mt-5">
              {tx.equipoTitulo}
            </h2>
            <p className="mt-4 text-texto-suave">{tx.equipoTexto}</p>
            <Link href="/empresa" className="enlace-flecha mt-6">
              {tx.conocenos}
              <IconoFlecha tamano={18} />
            </Link>
          </div>
          <Equipo equipo={config.empresa.equipo} />
        </div>
      </section>

      <Proceso proceso={config.proceso} garantias={config.garantias} />
      <div className="regla" />
      <Donde config={config} />
      <CtaFinal contacto={config.contacto} />
    </>
  );
}
