import Image from "next/image";
import { iniciales, type SiteConfig } from "@andrei-leads/core";

import { contexto } from "@/lib/idioma";
import { cn } from "@/lib/utils";

type Props = { equipo: SiteConfig["empresa"]["equipo"]; conBio?: boolean; className?: string };

/** Fichas del equipo: foto (o iniciales), nombre, cargo y, si `conBio`, su bio de `lib/diccionario`. */
export async function Equipo({ equipo, conBio = true, className }: Props) {
  const { tx } = await contexto();
  if (equipo.length === 0) return null;
  return (
    <ul className={cn("grid gap-8 sm:grid-cols-2", className)}>
      {equipo.map((p) => (
        <li key={p.nombre} className="grid grid-cols-[112px_1fr] gap-6 sm:grid-cols-[148px_1fr]">
          {p.foto ? (
            <Image
              src={p.foto.src}
              alt={p.foto.alt}
              width={296}
              height={370}
              quality={90}
              sizes="148px"
              className="aspect-[4/5] w-full rounded-foto object-cover grayscale-[15%]"
            />
          ) : (
            <span aria-hidden="true" className="flex aspect-[4/5] w-full items-center justify-center rounded-foto bg-alterna font-titulo text-[40px] text-primario">
              {iniciales(p.nombre)}
            </span>
          )}
          <div className="pt-1">
            <h3 className="font-titulo text-[28px] leading-tight">{p.nombre}</h3>
            {p.cargo && <p className="mt-1 text-[14px] font-semibold tracking-[0.04em] text-acento">{p.cargo}</p>}
            {conBio &&
              (tx.bios[p.nombre] ?? []).map((linea) => (
                <p key={linea} className="mt-3 text-[15.5px] text-texto-suave text-pretty">
                  {linea}
                </p>
              ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
