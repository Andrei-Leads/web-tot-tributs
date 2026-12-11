import Image from "next/image";
import { iniciales, type SiteConfig } from "@andrei-leads/core";

import { contexto } from "@/lib/idioma";
import { cn } from "@/lib/utils";

type Props = { equipo: SiteConfig["empresa"]["equipo"]; conBio?: boolean; className?: string };

/**
 * Fichas del equipo: foto grande arriba (4:5; en móvil, a todo el ancho), y debajo, tras una línea,
 * nombre, cargo y, si `conBio`, su bio de `lib/diccionario`. En columnas desde 640 px.
 */
export async function Equipo({ equipo, conBio = true, className }: Props) {
  const { tx } = await contexto();
  if (equipo.length === 0) return null;
  return (
    <ul className={cn("grid gap-x-8 gap-y-14 sm:grid-cols-2", className)}>
      {equipo.map((p) => (
        <li key={p.nombre} className="flex flex-col">
          {p.foto ? (
            <Image
              src={p.foto.src}
              alt={p.foto.alt}
              width={640}
              height={800}
              quality={90}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
              className="aspect-[4/5] w-full rounded-foto object-cover object-[50%_35%]"
            />
          ) : (
            <span aria-hidden="true" className="flex aspect-[4/5] w-full items-center justify-center rounded-foto bg-alterna font-titulo text-[64px] text-primario">
              {iniciales(p.nombre)}
            </span>
          )}
          <div className="mt-6 border-t border-texto/80 pt-5">
            <h3 className="font-titulo text-[30px] leading-tight">{p.nombre}</h3>
            {p.cargo && <p className="mt-1.5 text-[14px] font-semibold tracking-[0.04em] text-acento">{p.cargo}</p>}
            {conBio &&
              (tx.bios[p.nombre] ?? []).map((linea) => (
                <p key={linea} className="mt-3 text-[16px] text-texto-suave text-pretty">
                  {linea}
                </p>
              ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
