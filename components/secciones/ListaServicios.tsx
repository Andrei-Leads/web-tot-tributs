import Link from "next/link";
import type { Servicio } from "@andrei-leads/core";

import { IconoFlecha } from "@/components/Iconos";
import { cn } from "@/lib/utils";

/**
 * Servicios como índice de libro: número, título en serif, descripción y flecha; fila entera
 * enlazada. Se usa en el inicio y en /servicios.
 */
export function ListaServicios({ servicios, nivel = "h3", className }: { servicios: Servicio[]; nivel?: "h2" | "h3"; className?: string }) {
  const Titulo = nivel;
  return (
    <ol className={cn("border-t border-texto/80", className)}>
      {servicios.map((s, i) => (
        <li key={s.slug} className="border-b border-borde">
          <Link
            href={`/servicios/${s.slug}`}
            className="group grid grid-cols-[44px_1fr_auto] items-baseline gap-x-4 py-7 no-underline sm:grid-cols-[72px_minmax(0,0.9fr)_minmax(0,1.1fr)_auto] sm:gap-x-8"
          >
            <span className="cifras font-titulo text-[17px] text-acento">{String(i + 1).padStart(2, "0")}</span>
            <Titulo className="font-titulo text-[clamp(1.75rem,1.4rem+1.3vw,2.6rem)] leading-[1.05] tracking-[-0.015em] transition-colors group-hover:text-primario">
              {s.titulo}
            </Titulo>
            <p className="col-start-2 mt-2 text-texto-suave text-pretty sm:col-start-3 sm:mt-0">{s.descripcion}</p>
            <span className="col-start-3 row-start-1 flex size-11 items-center justify-center self-center rounded-full border border-borde transition-colors group-hover:border-primario group-hover:bg-primario group-hover:text-sobre-primario sm:col-start-4">
              <IconoFlecha tamano={18} />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
