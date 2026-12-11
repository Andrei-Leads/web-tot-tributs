/* eslint-disable @next/next/no-img-element -- PNG pequeño (240 × 63), sin optimizar: next/image no gana nada aquí. */
import { cn } from "@/lib/utils";

/**
 * Logo oficial de Assessoria Tot Tributs (el de tottributs.cat, enviado por ysst el 11-dic-2026).
 * Solo existe en 240 × 63 px: si llega una versión más grande (o en SVG), se cambia el archivo.
 * `alto` en píxeles CSS; el ancho sale de la proporción.
 */
export function Marca({ className, alto = 44 }: { className?: string; alto?: number }) {
  return (
    <img
      src="/logo/assessoria-tot-tributs.png"
      alt="Assessoria Tot Tributs"
      width={Math.round((alto * 240) / 63)}
      height={alto}
      className={cn("block h-auto max-w-none", className)}
      style={{ height: alto, width: "auto" }}
    />
  );
}
