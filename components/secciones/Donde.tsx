import { direccionLinea, MapaGoogle, telefonoVisible, urlComoLlegar, type SiteConfig } from "@andrei-leads/core";

import { emailVisible } from "@/components/secciones/Pie";
import { horarioDe } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";
import { cn } from "@/lib/utils";

type Props = { config: SiteConfig; nivel?: "h1" | "h2"; titulo?: string; texto?: string; className?: string };

/**
 * Dónde estamos: dirección, teléfono, horario y el mapa de Google de core (se carga solo con las
 * cookies aceptadas o al pulsar «Ver mapa»). En el inicio (h2) y como cuerpo de /contacto (h1).
 */
export async function Donde({ config, nivel = "h2", titulo, texto, className }: Props) {
  const { idioma, tx } = await contexto();
  const { contacto } = config;
  const Titulo = nivel;
  const CLAVE = "text-[12px] font-semibold tracking-[0.16em] text-texto-suave uppercase";
  return (
    <section aria-labelledby="donde-titulo" className={cn("contenedor seccion grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16", className)}>
      <div>
        <p className="antetitulo">{tx.dondeAntetitulo}</p>
        <Titulo id="donde-titulo" className={nivel === "h1" ? "titular mt-5 text-[clamp(2.6rem,1.8rem+3vw,4.4rem)]" : "h2 mt-5"}>
          {titulo ?? tx.dondeTitulo}
        </Titulo>
        <p className="mt-4 max-w-[44ch] text-texto-suave">{texto ?? tx.dondeTexto}</p>
        <dl className="mt-10 divide-y divide-borde border-y border-borde">
          <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr]">
            <dt className={CLAVE}>{tx.direccion}</dt>
            <dd>
              {direccionLinea(contacto.direccion)}
              <br />
              <a href={urlComoLlegar(contacto)} rel="noopener" className="enlace-flecha min-h-10 text-[15px]">
                {tx.comoLlegar}
              </a>
            </dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr]">
            <dt className={CLAVE}>{tx.telefono}</dt>
            <dd>
              <a href={`tel:${contacto.telefono}`} className="cifras font-titulo text-[26px] leading-tight no-underline hover:text-primario">
                {telefonoVisible(contacto.telefono)}
              </a>
            </dd>
          </div>
          {emailVisible(contacto.email) && (
            <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr]">
              <dt className={CLAVE}>{tx.email}</dt>
              <dd>
                <a href={`mailto:${contacto.email}`} className="underline underline-offset-4">
                  {contacto.email}
                </a>
              </dd>
            </div>
          )}
          <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr]">
            <dt className={CLAVE}>{tx.horario}</dt>
            <dd>
              {horarioDe(contacto.horario, idioma).map((l) => (
                <p key={l.dias}>
                  {l.dias}: <span className="cifras">{l.horas}</span>
                </p>
              ))}
              <p className="text-texto-suave">{tx.tardesCita}</p>
            </dd>
          </div>
        </dl>
      </div>
      <MapaGoogle
        config={config}
        idioma={idioma}
        className="aspect-[4/3] w-full overflow-hidden rounded-tarjeta border border-borde lg:aspect-auto lg:min-h-[520px]"
        classNameBoton="boton boton-primario"
      />
    </section>
  );
}
