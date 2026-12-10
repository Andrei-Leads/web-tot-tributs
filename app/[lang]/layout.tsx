import type { Metadata } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { Analitica, AvisoCookies, crearMetadatos, estiloMarca } from "@andrei-leads/core";

import "../globals.css";
import { BarraMovil } from "@/components/base/BarraMovil";
import { DatosNegocio } from "@/components/DatosNegocio";
import { Cabecera } from "@/components/secciones/Cabecera";
import { Pie } from "@/components/secciones/Pie";
import { IDIOMAS } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";
import { mensajeInicio } from "@/lib/mensajes";
import { menu } from "@/lib/navegacion";

// next/font las sirve desde la propia web (sin peticiones a Google).
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { idioma, config } = await contexto();
  const m = crearMetadatos(config);
  return idioma === "ca" ? { ...m, openGraph: { ...m.openGraph, locale: "ca_ES" } } : m;
}

/** Cabecera, pie y barra móvil comunes. En móvil, el `<body>` reserva la altura de la barra. */
export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { idioma, tx, config } = await contexto();
  const { negocio, contacto, redes } = config;
  const enlaces = menu(idioma);
  return (
    <html lang={idioma} style={estiloMarca(config)} className={`${newsreader.variable} ${instrument.variable}`}>
      <body className="min-h-dvh pb-[calc(74px+env(safe-area-inset-bottom))] lg:pb-0">
        <DatosNegocio config={config} />
        <Analitica config={config} />
        <AvisoCookies config={config} idioma={idioma} />
        <a href="#contenido" className="fixed top-3 left-3 z-50 -translate-y-[200%] rounded-full bg-superficie px-5 py-3 font-semibold focus-visible:translate-y-0">
          {tx.saltar}
        </a>
        <Cabecera nombre={negocio.nombre} telefono={contacto.telefono} enlaces={enlaces} idioma={idioma} />
        <main id="contenido" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Pie negocio={negocio} contacto={contacto} redes={redes} enlaces={enlaces} />
        <BarraMovil telefono={contacto.telefono} whatsapp={contacto.whatsapp} mensaje={mensajeInicio(contacto, idioma)} />
      </body>
    </html>
  );
}
