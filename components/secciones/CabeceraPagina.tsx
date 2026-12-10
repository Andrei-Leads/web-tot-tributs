import type { Ancla } from "@andrei-leads/core";

import { Migas } from "@/components/base/Migas";

/** Cabecera de las páginas interiores: migas, antetítulo opcional, h1 en serif y entradilla. */
export function CabeceraPagina({ migas, antetitulo, titulo, texto }: { migas: Ancla[]; antetitulo?: string; titulo: string; texto?: string }) {
  return (
    <div className="contenedor pt-6 pb-[clamp(40px,5vw,72px)]">
      <Migas migas={migas} />
      {antetitulo && <p className="antetitulo mt-8">{antetitulo}</p>}
      <h1 className="titular mt-5 max-w-[18ch] text-[clamp(2.6rem,1.8rem+3.4vw,4.8rem)]">{titulo}</h1>
      {texto && <p className="mt-6 max-w-[52ch] text-[clamp(1.1rem,1rem+0.4vw,1.3rem)] text-texto-suave text-pretty">{texto}</p>}
    </div>
  );
}
