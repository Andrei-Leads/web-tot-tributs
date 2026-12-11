import Link from "next/link";

import { IconoFlecha } from "@/components/Iconos";
import { Calendario } from "@/components/secciones/Calendario";
import { contexto } from "@/lib/idioma";

/**
 * «Calendario del contribuyente»: texto a la izquierda y la hoja de próximos plazos a la derecha.
 * Va justo después de los servicios: de «lo que llevamos» a «cuándo vence».
 */
export async function Plazos() {
  const { tx } = await contexto();
  return (
    <section aria-labelledby="plazos-titulo" className="border-y border-borde bg-alterna/60">
      <div className="contenedor seccion grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="antetitulo">{tx.plazosAntetitulo}</p>
          <h2 id="plazos-titulo" className="h2 mt-5 max-w-[16ch]">
            {tx.plazosTitulo}
          </h2>
          <p className="mt-5 max-w-[46ch] text-texto-suave text-pretty">{tx.plazosTexto}</p>
          <Link href="/servicios/fiscal" className="enlace-flecha mt-6">
            {tx.plazosEnlace}
            <IconoFlecha tamano={18} />
          </Link>
        </div>
        <Calendario />
      </div>
    </section>
  );
}
