import { BotonLlamada, BotonWhatsApp, LogoWhatsApp, telefonoVisible, type SiteConfig } from "@andrei-leads/core";

import { IconoTelefono } from "@/components/Iconos";
import { contexto } from "@/lib/idioma";
import { cn } from "@/lib/utils";

type Props = {
  contacto: Pick<SiteConfig["contacto"], "telefono" | "whatsapp">;
  mensaje: string;
  /** "claro": sobre papel. "oscuro": sobre el bloque de tinta del CTA final. */
  tono?: "claro" | "oscuro";
  className?: string;
};

/**
 * Llamar (principal, con el número a la vista) + WhatsApp si existe. En móvil, apilados y a todo el
 * ancho. Los dos son los botones de core (`tel:` y `wa.me`); aquí solo el aspecto.
 */
export async function BotonesContacto({ contacto, mensaje, tono = "claro", className }: Props) {
  const { tx } = await contexto();
  return (
    <div className={cn("flex flex-wrap gap-3 max-sm:flex-col", className)}>
      <BotonLlamada telefono={contacto.telefono} className={cn("boton max-sm:w-full", tono === "oscuro" ? "boton-claro" : "boton-primario")}>
        <IconoTelefono />
        <span>
          {tx.llamar} <span className="cifras">{telefonoVisible(contacto.telefono)}</span>
        </span>
      </BotonLlamada>
      {contacto.whatsapp && (
        <BotonWhatsApp numero={contacto.whatsapp} mensaje={mensaje} className={cn("boton max-sm:w-full", tono === "oscuro" ? "boton-claro-contorno" : "boton-contorno")}>
          <LogoWhatsApp size={19} />
          WhatsApp
        </BotonWhatsApp>
      )}
    </div>
  );
}
