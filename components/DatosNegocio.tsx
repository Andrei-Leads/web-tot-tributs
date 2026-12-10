import { crearDatosEstructurados, type SiteConfig } from "@andrei-leads/core";

/**
 * JSON-LD del negocio con `@type: AccountingService` (asesoría). Es el de core cambiando solo el
 * tipo: la lista de `tipoSchema` de core 0.9.0 es de oficios y no lo incluye. Si core lo añade, se
 * vuelve a `<DatosEstructurados>` con `tipoSchema: ["AccountingService"]`.
 */
export function DatosNegocio({ config }: { config: SiteConfig }) {
  const datos = { ...crearDatosEstructurados(config), "@type": ["AccountingService", "ProfessionalService"] };
  const json = JSON.stringify(datos).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
