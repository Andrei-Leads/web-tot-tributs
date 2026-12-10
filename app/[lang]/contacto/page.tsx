import type { Metadata } from "next";
import { direccionLinea, metadatosPagina, telefonoVisible } from "@andrei-leads/core";

import { Migas } from "@/components/base/Migas";
import { Donde } from "@/components/secciones/Donde";
import { contexto } from "@/lib/idioma";

export async function generateMetadata(): Promise<Metadata> {
  const { tx, config } = await contexto();
  const { contacto, negocio } = config;
  return metadatosPagina(config, {
    ruta: "/contacto",
    titulo: tx.contactoTitulo,
    descripcion: `${negocio.nombre}: ${direccionLinea(contacto.direccion)}. ${tx.telefono} ${telefonoVisible(contacto.telefono)}.`,
  });
}

/** Contacto: el bloque «Dónde estamos» como página, con el h1. */
export default async function Contacto() {
  const { tx, config } = await contexto();
  return (
    <>
      <div className="contenedor pt-6">
        <Migas
          migas={[
            { href: "/", texto: tx.inicio },
            { href: "/contacto", texto: tx.contacto },
          ]}
        />
      </div>
      <Donde config={config} nivel="h1" titulo={tx.contactoTitulo} texto={tx.contactoTexto} className="pt-8" />
    </>
  );
}
