import type { Metadata } from "next";
import { metadatosPagina } from "@andrei-leads/core";

import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { CtaFinal } from "@/components/secciones/CtaFinal";
import { Equipo } from "@/components/secciones/Equipo";
import { Proceso } from "@/components/secciones/Proceso";
import { contexto } from "@/lib/idioma";

export async function generateMetadata(): Promise<Metadata> {
  const { tx, config } = await contexto();
  return metadatosPagina(config, { ruta: "/empresa", titulo: tx.despachoTitulo, descripcion: config.empresa.historia[0]?.slice(0, 155) });
}

/** El despacho: lema, historia, equipo con bios y cómo trabajamos. */
export default async function Empresa() {
  const { tx, config } = await contexto();
  const { historia, equipo } = config.empresa;
  return (
    <>
      <CabeceraPagina
        migas={[
          { href: "/", texto: tx.inicio },
          { href: "/empresa", texto: tx.despacho },
        ]}
        antetitulo={tx.heroAntetitulo}
        titulo={tx.heroLema}
      />
      {historia.length > 0 && (
        <div className="contenedor grid gap-10 pb-[clamp(64px,8vw,112px)] lg:grid-cols-[0.8fr_1.6fr]">
          <h2 className="h2">{tx.despachoTexto}</h2>
          <div className="max-w-[62ch] space-y-5 text-[18px] leading-relaxed">
            {historia.map((p) => (
              <p key={p} className="text-pretty">
                {p}
              </p>
            ))}
          </div>
        </div>
      )}
      {equipo.length > 0 && (
        <section aria-labelledby="equipo" className="border-y border-borde bg-superficie">
          <div className="contenedor seccion">
            <p className="antetitulo">{tx.equipoAntetitulo}</p>
            <h2 id="equipo" className="h2 mt-5">
              {tx.nuestroEquipo}
            </h2>
            <Equipo equipo={equipo} className="mt-12 lg:max-w-[880px]" />
          </div>
        </section>
      )}
      <Proceso proceso={config.proceso} garantias={config.garantias} />
      <CtaFinal contacto={config.contacto} />
    </>
  );
}
