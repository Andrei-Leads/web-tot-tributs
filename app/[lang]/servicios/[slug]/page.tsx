import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarServicio, metadatosServicio, otrosServicios, parametrosServicios } from "@andrei-leads/core";

import { BotonesContacto } from "@/components/Botones";
import { IconoCheck, IconoFlecha } from "@/components/Iconos";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { CtaFinal } from "@/components/secciones/CtaFinal";
import { horarioDe } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";
import { mensajeDeServicio } from "@/lib/mensajes";
import config from "@/site.config"; // solo para los slugs (iguales en los dos idiomas)

// Sin esto, con partialPrefetching un slug inexistente da 200 en la primera visita.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return parametrosServicios(config);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { config } = await contexto();
  return metadatosServicio(config, slug);
}

/** Ficha de servicio: h1, texto y «Qué incluye» a la izquierda; tarjeta de contacto fija a la derecha. */
export default async function Page({ params }: PageProps<"/[lang]/servicios/[slug]">) {
  const { slug } = await params;
  const { idioma, tx, config } = await contexto();
  const servicio = buscarServicio(config, slug);
  if (!servicio) notFound();
  const { contacto } = config;
  const mensaje = mensajeDeServicio(servicio, idioma);
  const otros = otrosServicios(config.servicios, servicio);

  return (
    <>
      <CabeceraPagina
        migas={[
          { href: "/", texto: tx.inicio },
          { href: "/servicios", texto: tx.servicios },
          { href: `/servicios/${servicio.slug}`, texto: servicio.titulo },
        ]}
        antetitulo={tx.serviciosAntetitulo}
        titulo={servicio.titulo}
        texto={servicio.descripcion}
      />
      <div className="contenedor grid gap-14 pb-[clamp(72px,9vw,128px)] lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <div className="max-w-[62ch] space-y-5 text-[18px] leading-relaxed">
            {servicio.contenido.map((p) => (
              <p key={p} className="text-pretty">
                {p}
              </p>
            ))}
          </div>
          {servicio.incluye.length > 0 && (
            <section aria-labelledby="incluye" className="mt-14">
              <h2 id="incluye" className="font-titulo text-[32px] leading-tight">
                {tx.queIncluye}
              </h2>
              <ul className="mt-6 border-t border-texto/80">
                {servicio.incluye.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-borde py-3.5">
                    <IconoCheck tamano={19} className="mt-0.5 flex-none text-acento" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside aria-labelledby="hablemos" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-tarjeta border border-borde bg-superficie p-7">
            <h2 id="hablemos" className="font-titulo text-[28px] leading-tight">
              {tx.hablemos}
            </h2>
            <p className="mt-3 text-texto-suave">{tx.hablemosTexto}</p>
            <BotonesContacto contacto={contacto} mensaje={mensaje} className="mt-6 flex-col [&>*]:w-full" />
            <p className="mt-5 border-t border-borde pt-4 text-[14px] text-texto-suave">
              {horarioDe(contacto.horario, idioma).map((l) => (
                <span key={l.dias}>
                  {l.dias}, <span className="cifras">{l.horas}</span>.{" "}
                </span>
              ))}
              {tx.tardesCita}.
            </p>
          </div>
          {otros.length > 0 && (
            <nav aria-labelledby="otros" className="mt-10">
              <h2 id="otros" className="text-[12px] font-semibold tracking-[0.16em] text-texto-suave uppercase">
                {tx.otrosServicios}
              </h2>
              <ul className="mt-3 border-t border-borde">
                {otros.map((s) => (
                  <li key={s.slug} className="border-b border-borde">
                    <Link href={`/servicios/${s.slug}`} className="group flex min-h-14 items-center justify-between gap-4 font-titulo text-[22px] no-underline hover:text-primario">
                      {s.titulo}
                      <IconoFlecha tamano={17} className="flex-none transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>
      <CtaFinal contacto={contacto} mensaje={mensaje} />
    </>
  );
}
