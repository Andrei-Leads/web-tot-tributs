"use client";

import { COOKIE_IDIOMA, type Idioma } from "@/lib/diccionario";
import { cn } from "@/lib/utils";

const OPCIONES: { valor: Idioma; corto: string; nombre: string }[] = [
  { valor: "es", corto: "ES", nombre: "castellano" },
  { valor: "ca", corto: "CA", nombre: "català" },
];

/** Fuera del componente: guardar la cookie y recargar no es estado de React. */
function elegirIdioma(valor: Idioma) {
  document.cookie = `${COOKIE_IDIOMA}=${valor}; path=/; max-age=31536000; samesite=lax`;
  window.location.reload();
}

/**
 * Selector ES | CA (ysst, 9-dic-2026). Guarda la preferencia en la cookie `idioma` (un año, solo esta
 * web) y recarga: `proxy.ts` sirve la misma URL en el otro idioma.
 */
export function SelectorIdioma({ actual, etiqueta, className }: { actual: Idioma; etiqueta: string; className?: string }) {
  function cambiar(valor: Idioma) {
    if (valor === actual) return;
    elegirIdioma(valor);
  }
  return (
    <div role="group" aria-label={etiqueta} className={cn("inline-flex flex-none items-center rounded-full border border-borde p-0.5 text-[13px] font-semibold", className)}>
      {OPCIONES.map((o) => (
        <button
          key={o.valor}
          type="button"
          lang={o.valor}
          aria-pressed={o.valor === actual}
          aria-label={`${o.corto}, ${o.nombre}`}
          onClick={() => cambiar(o.valor)}
          className={cn(
            "inline-flex min-h-9 min-w-10 tracking-wide items-center justify-center rounded-full px-2.5 transition-colors",
            o.valor === actual ? "bg-texto text-fondo" : "text-texto-suave hover:text-texto",
          )}
        >
          {o.corto}
        </button>
      ))}
    </div>
  );
}
