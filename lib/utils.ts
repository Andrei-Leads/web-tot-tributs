import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** `cn` de shadcn con los tokens propios declarados (si no, tailwind-merge borra `text-display` junto a un color). */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h2", "cuerpo"],
      radius: ["boton", "tarjeta", "foto"],
      font: ["titulo", "texto"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
