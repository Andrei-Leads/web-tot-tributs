import { BotonLlamada, BotonWhatsApp, LogoWhatsApp, telefonoVisible } from "@andrei-leads/core";

import { IconoTelefono } from "@/components/Iconos";
import { contexto } from "@/lib/idioma";
import { cn } from "@/lib/utils";

type Props = {
  telefono: string;
  /** Sin `whatsapp`, «Llamar» a todo el ancho. */
  whatsapp?: string;
  mensaje: string;
};

/** Barra móvil [Llamar] [WhatsApp]. Oculta desde 1024 px; el `<body>` reserva su altura en móvil. */
export async function BarraMovil({ telefono, whatsapp, mensaje }: Props) {
  const { tx } = await contexto();
  return (
    <nav
      aria-label={tx.contactoRapido}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid gap-2.5 border-t border-borde bg-superficie/95 px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] backdrop-blur lg:hidden",
        whatsapp ? "grid-cols-2" : "grid-cols-1",
      )}
    >
      <BotonLlamada telefono={telefono} className="boton boton-primario">
        <IconoTelefono />
        {tx.llamar}
        <span className="cifras font-normal opacity-85">{telefonoVisible(telefono)}</span>
      </BotonLlamada>
      {whatsapp && (
        <BotonWhatsApp numero={whatsapp} mensaje={mensaje} className="boton boton-contorno">
          <LogoWhatsApp size={19} />
          WhatsApp
        </BotonWhatsApp>
      )}
    </nav>
  );
}
