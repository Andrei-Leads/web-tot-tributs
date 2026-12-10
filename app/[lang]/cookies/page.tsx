import type { Metadata } from "next";
import { PoliticaCookies, metadatosPagina } from "@andrei-leads/core";

import { LecturaLegal } from "@/components/secciones/LecturaLegal";
import config from "@/site.config";

export const metadata: Metadata = metadatosPagina(config, { ruta: "/cookies", titulo: "Política de cookies", indexable: false });

export default function Page() {
  return (
    <LecturaLegal ruta="/cookies" texto="Política de cookies">
      <PoliticaCookies config={config} />
      {/* Propio de esta web: el selector de idioma ES | CA (components/cliente/SelectorIdioma.tsx). */}
      <section className="mx-auto max-w-3xl space-y-4 px-6 pb-16 leading-relaxed">
        <h2 className="pt-4 text-xl font-semibold">Cookie de idioma</h2>
        <p>
          Si eliges idioma con el selector ES | CA, esta web guarda en tu navegador una cookie propia llamada «idioma», durante un año,
          solo para recordar tu elección. No sirve para nada más y no se comparte con nadie. Si no usas el selector, no se guarda.
        </p>
      </section>
    </LecturaLegal>
  );
}
