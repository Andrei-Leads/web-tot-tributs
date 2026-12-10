import type { Metadata } from "next";
import { metadatosPagina } from "@andrei-leads/core";

import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { CtaFinal } from "@/components/secciones/CtaFinal";
import { ListaServicios } from "@/components/secciones/ListaServicios";
import { contexto } from "@/lib/idioma";

export async function generateMetadata(): Promise<Metadata> {
  const { tx, config } = await contexto();
  return metadatosPagina(config, { ruta: "/servicios", titulo: tx.serviciosPaginaTitulo, descripcion: tx.serviciosPaginaTexto });
}

export default async function Servicios() {
  const { tx, config } = await contexto();
  return (
    <>
      <CabeceraPagina
        migas={[
          { href: "/", texto: tx.inicio },
          { href: "/servicios", texto: tx.servicios },
        ]}
        antetitulo={tx.serviciosAntetitulo}
        titulo={tx.serviciosPaginaTitulo}
        texto={tx.serviciosPaginaTexto}
      />
      <div className="contenedor pb-[clamp(72px,9vw,128px)]">
        <ListaServicios servicios={config.servicios} nivel="h2" />
      </div>
      <CtaFinal contacto={config.contacto} />
    </>
  );
}
