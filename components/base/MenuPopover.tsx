import Link from "next/link";
import type { ReactNode } from "react";
import type { Ancla } from "@andrei-leads/core";

import { cn } from "@/lib/utils";

type Props = {
  enlaces: readonly Ancla[];
  /** `id` del panel; el botón que lo abre lleva `popoverTarget={id}`. Único por página. */
  id?: string;
  /** Contenido del botón (por defecto «Menú»). */
  texto?: ReactNode;
  /** Bajo los enlaces (p. ej. la pareja de CTAs). */
  pie?: ReactNode;
  className?: string;
  claseBoton?: string;
  inicio?: string;
  cerrar?: string;
  etiqueta?: string;
  principal?: string;
};

/**
 * Pieza base del registro, reestilada: hoja inferior sobre `superficie`, enlaces grandes en serif y
 * «Cerrar» a todo el ancho. API `popover` nativa: abre y cierra sin JavaScript, con Esc o al tocar
 * fuera. Animación en globals.css (`.menu-hoja`).
 */
export function MenuPopover({ enlaces, id = "menu", texto = "Menú", pie, className, claseBoton, inicio = "Inicio", cerrar = "Cerrar", etiqueta = "Menú", principal = "Principal" }: Props) {
  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-texto/25 px-4 text-[15px] font-semibold text-texto",
          claseBoton,
        )}
      >
        {texto}
      </button>
      <div
        id={id}
        popover="auto"
        role="dialog"
        aria-label={etiqueta}
        className={cn("menu-hoja rounded-t-[24px] bg-superficie px-6 pt-3.5 pb-[calc(28px+env(safe-area-inset-bottom))] text-texto", className)}
      >
        <div aria-hidden="true" className="mx-auto mb-3 h-[5px] w-11 rounded-full bg-borde" />
        <nav aria-label={principal}>
          <ul>
            {[{ href: "/", texto: inicio }, ...enlaces].map((e) => (
              <li key={e.href} className="border-b border-borde">
                <Link href={e.href} className="flex min-h-14 items-center font-titulo text-[30px] leading-tight no-underline">
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {pie && <div className="mt-5">{pie}</div>}
        <button
          type="button"
          popoverTarget={id}
          popoverTargetAction="hide"
          className="boton boton-contorno mt-4 w-full"
        >
          {cerrar}
        </button>
      </div>
    </>
  );
}
