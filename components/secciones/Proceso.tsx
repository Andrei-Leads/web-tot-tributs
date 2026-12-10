import type { SiteConfig } from "@andrei-leads/core";

import { IconoCheck } from "@/components/Iconos";
import { contexto } from "@/lib/idioma";

/** «Cómo trabajamos»: cuatro pasos en fila con número grande y, debajo, las garantías del cartel. */
export async function Proceso({ proceso, garantias }: Pick<SiteConfig, "proceso" | "garantias">) {
  const { tx } = await contexto();
  if (proceso.length === 0) return null;
  return (
    <section aria-labelledby="proceso-titulo" className="contenedor seccion">
      <p className="antetitulo">{tx.procesoAntetitulo}</p>
      <h2 id="proceso-titulo" className="h2 mt-5 max-w-[22ch]">
        {tx.procesoTitulo}
      </h2>
      <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {proceso.map((p, i) => (
          <li key={p.titulo} className="border-t border-texto/80 pt-5">
            <p className="cifras font-titulo text-[56px] leading-none text-primario/90">{i + 1}</p>
            <h3 className="mt-5 text-[19px] font-semibold">{p.titulo}</h3>
            <p className="mt-2 text-texto-suave text-pretty">{p.texto}</p>
          </li>
        ))}
      </ol>
      {garantias.length > 0 && (
        <ul className="mt-14 flex flex-wrap gap-3">
          {garantias.map((g) => (
            <li key={g} className="inline-flex items-center gap-2 rounded-full border border-borde bg-superficie px-4 py-2 text-[15px] font-medium">
              <IconoCheck tamano={16} className="text-acento" />
              {g}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
