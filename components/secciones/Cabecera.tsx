import Link from "next/link";
import { BotonLlamada, telefonoVisible, type Ancla } from "@andrei-leads/core";

import { MenuPopover } from "@/components/base/MenuPopover";
import { SelectorIdioma } from "@/components/cliente/SelectorIdioma";
import { IconoTelefono } from "@/components/Iconos";
import { Marca } from "@/components/Marca";
import type { Idioma } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";

type Props = { nombre: string; telefono: string; enlaces: Ancla[]; idioma: Idioma };

/**
 * Cabecera fija: marca, menú en línea desde 1024 px, selector ES | CA y «Llamar» con el número. En
 * móvil, marca + selector + «Menú» (el teléfono va en la barra inferior). Fondo al bajar: globals.css.
 */
export async function Cabecera({ nombre, telefono, enlaces, idioma }: Props) {
  const { tx } = await contexto();
  return (
    <header className="cabecera sticky top-0 z-30 isolate">
      <div className="contenedor flex min-h-[72px] items-center gap-4">
        <Link href="/" className="mr-auto no-underline" aria-label={`${nombre}, ${tx.inicio.toLowerCase()}`}>
          <Marca alto={40} />
        </Link>
        <nav aria-label={tx.principal} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium no-underline hover:bg-alterna">
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SelectorIdioma actual={idioma} etiqueta={tx.idiomaEtiqueta} />
        <BotonLlamada telefono={telefono} className="boton boton-primario hidden min-h-11 px-5 text-[15px] lg:inline-flex">
          <IconoTelefono tamano={16} />
          <span className="cifras">{telefonoVisible(telefono)}</span>
        </BotonLlamada>
        <div className="lg:hidden">
          <MenuPopover enlaces={enlaces} texto={tx.menu} inicio={tx.inicio} cerrar={tx.cerrar} etiqueta={tx.menu} principal={tx.principal} />
        </div>
      </div>
    </header>
  );
}
