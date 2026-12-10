import Link from "next/link";
import type { Servicio } from "@andrei-leads/core";

import { IconoCheck } from "@/components/Iconos";
import { contexto } from "@/lib/idioma";

/** «Para quién trabajamos»: autónomos, empresas y particulares, con los servicios que más les tocan. */
export async function Publicos({ servicios }: { servicios: Servicio[] }) {
  const { tx } = await contexto();
  const porSlug = new Map(servicios.map((s) => [s.slug, s]));
  return (
    <section aria-labelledby="publicos-titulo" className="border-y border-borde bg-superficie">
      <div className="contenedor seccion">
        <p className="antetitulo">{tx.paraQuienAntetitulo}</p>
        <h2 id="publicos-titulo" className="h2 mt-5 max-w-[18ch]">
          {tx.paraQuienTitulo}
        </h2>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-tarjeta border border-borde bg-borde md:grid-cols-3">
          {tx.publicos.map((p, i) => (
            <li key={p.titulo} className="flex flex-col bg-superficie p-[clamp(24px,3vw,36px)]">
              <p className="cifras font-titulo text-[15px] text-acento">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-titulo text-[30px] leading-tight">{p.titulo}</h3>
              <p className="mt-2 text-texto-suave">{p.texto}</p>
              <ul className="mt-6 space-y-2.5">
                {p.puntos.map((punto) => (
                  <li key={punto} className="flex gap-2.5">
                    <IconoCheck tamano={18} className="mt-1 flex-none text-primario" />
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex flex-wrap gap-x-4 pt-7">
                {p.servicios
                  .map((slug) => porSlug.get(slug))
                  .filter((s): s is Servicio => !!s)
                  .map((s) => (
                    <Link key={s.slug} href={`/servicios/${s.slug}`} className="enlace-flecha text-[15px]">
                      {s.titulo}
                    </Link>
                  ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
