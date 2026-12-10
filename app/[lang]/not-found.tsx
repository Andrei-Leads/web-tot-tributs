import type { Metadata } from "next";
import Link from "next/link";

import { BotonesContacto } from "@/components/Botones";
import { contexto } from "@/lib/idioma";
import { mensajeNoEncontrada } from "@/lib/mensajes";

export const metadata: Metadata = { title: "Página no encontrada", robots: null, alternates: { canonical: null } };

export default async function NoEncontrada() {
  const { idioma, tx, config } = await contexto();
  return (
    <div className="contenedor seccion">
      <p className="antetitulo">404</p>
      <h1 className="titular mt-5 text-[clamp(2.6rem,1.8rem+3.4vw,4.8rem)]">{tx.noEncontradaH1}</h1>
      <p className="mt-5 max-w-[52ch] text-texto-suave">{tx.noEncontradaTexto}</p>
      <ul className="mt-8 flex flex-wrap gap-x-6">
        {[
          { href: "/", texto: tx.inicio },
          { href: "/servicios", texto: tx.servicios },
          { href: "/contacto", texto: tx.contacto },
        ].map((e) => (
          <li key={e.href}>
            <Link href={e.href} className="enlace-flecha">
              {e.texto}
            </Link>
          </li>
        ))}
      </ul>
      <BotonesContacto contacto={config.contacto} mensaje={mensajeNoEncontrada(idioma)} className="mt-10" />
    </div>
  );
}
