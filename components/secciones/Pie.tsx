import Link from "next/link";
import { direccionLinea, listaRedes, telefonoVisible, type Ancla, type SiteConfig } from "@andrei-leads/core";

import { Marca } from "@/components/Marca";
import { anioActual } from "@/lib/anio";
import { enlacesLegalesDe, horarioDe } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";

type Props = Pick<SiteConfig, "negocio" | "contacto" | "redes"> & { enlaces: Ancla[] };

/** Un email de ejemplo (`.example`) no se enseña. */
export function emailVisible(email: string) {
  return !email.endsWith(".example");
}

/** Pie en tinta: marca y lema, contacto, horario, menú y legales (`enlacesLegales` de core, traducidos). */
export async function Pie({ negocio, contacto, redes, enlaces }: Props) {
  const { idioma, tx } = await contexto();
  const anio = await anioActual();
  const CLAVE = "mb-3 text-[12px] font-semibold tracking-[0.16em] text-white/55 uppercase";
  return (
    <footer data-oscuro className="bg-tinta text-white/85">
      <div className="contenedor grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Marca claro className="text-white" />
          <p className="mt-5 max-w-[30ch] font-titulo text-[22px] leading-snug text-white">{tx.pieLema}</p>
        </div>
        <div>
          <h2 className={CLAVE}>{tx.contacto}</h2>
          <address className="space-y-2 not-italic">
            <p>{direccionLinea(contacto.direccion)}</p>
            <p>
              <a href={`tel:${contacto.telefono}`} className="cifras underline-offset-4 hover:underline">
                {telefonoVisible(contacto.telefono)}
              </a>
            </p>
            {emailVisible(contacto.email) && (
              <p>
                <a href={`mailto:${contacto.email}`} className="underline-offset-4 hover:underline">
                  {contacto.email}
                </a>
              </p>
            )}
          </address>
        </div>
        <div>
          <h2 className={CLAVE}>{tx.horario}</h2>
          <ul className="space-y-1">
            {horarioDe(contacto.horario, idioma).map((l) => (
              <li key={l.dias}>
                {l.dias}
                <br />
                <span className="cifras">{l.horas}</span>
              </li>
            ))}
            <li className="pt-1 text-white/65">{tx.tardesCita}</li>
          </ul>
        </div>
        <nav aria-label={tx.principal}>
          <h2 className={CLAVE}>{tx.menu}</h2>
          <ul className="space-y-1">
            {[{ href: "/", texto: tx.inicio }, ...enlaces].map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">
                  {e.texto}
                </Link>
              </li>
            ))}
            {listaRedes(redes).map((r) => (
              <li key={r.href}>
                <a href={r.href} rel="noopener" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">
                  {r.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/12">
        <div className="contenedor flex flex-wrap items-center gap-x-6 gap-y-2 py-6 text-[14px] text-white/60">
          <p className="mr-auto">
            © {anio} {negocio.nombreLegal.replace(/\.$/, "")}. {tx.derechos}
          </p>
          <nav aria-label={tx.legal}>
            <ul className="flex flex-wrap gap-x-5">
              {enlacesLegalesDe(idioma).map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
