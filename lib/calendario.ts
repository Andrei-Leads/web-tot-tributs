import { cacheLife } from "next/cache";

import type { Idioma } from "@/lib/diccionario";

/**
 * Calendario del contribuyente para la tarjeta del inicio: plazos generales de la AEAT para
 * autónomos y pymes (los que se repiten cada año). Si un último día cae en festivo, Hacienda lo
 * pasa al siguiente hábil: la tarjeta lo avisa y aquí no se calcula.
 */
type Plazo = {
  /** Mes (0 = enero) y días de inicio y fin. */
  mes: number;
  desde: number;
  hasta: number;
  /** Mes de fin si no es el mismo (renta: de abril a junio). */
  mesHasta?: number;
  titulo: Record<Idioma, string>;
  detalle: Record<Idioma, string>;
};

const PLAZOS: Plazo[] = [
  {
    mes: 0,
    desde: 1,
    hasta: 30,
    titulo: { es: "4.º trimestre y resúmenes anuales", ca: "4t trimestre i resums anuals" },
    detalle: { es: "IVA, IRPF y retenciones · modelos 303, 130, 111, 115, 390 y 190", ca: "IVA, IRPF i retencions · models 303, 130, 111, 115, 390 i 190" },
  },
  {
    mes: 3,
    desde: 1,
    hasta: 20,
    titulo: { es: "1.er trimestre", ca: "1r trimestre" },
    detalle: { es: "IVA, IRPF y retenciones · modelos 303, 130, 111 y 115", ca: "IVA, IRPF i retencions · models 303, 130, 111 i 115" },
  },
  {
    mes: 3,
    desde: 1,
    mesHasta: 5,
    hasta: 30,
    titulo: { es: "Renta y Patrimonio", ca: "Renda i Patrimoni" },
    detalle: { es: "Campaña de la declaración de la renta · modelos 100 y 714", ca: "Campanya de la declaració de la renda · models 100 i 714" },
  },
  {
    mes: 6,
    desde: 1,
    hasta: 20,
    titulo: { es: "2.º trimestre", ca: "2n trimestre" },
    detalle: { es: "IVA, IRPF y retenciones · modelos 303, 130, 111 y 115", ca: "IVA, IRPF i retencions · models 303, 130, 111 i 115" },
  },
  {
    mes: 6,
    desde: 1,
    hasta: 25,
    titulo: { es: "Impuesto sobre Sociedades", ca: "Impost sobre Societats" },
    detalle: { es: "Sociedades con ejercicio de enero a diciembre · modelo 200", ca: "Societats amb exercici de gener a desembre · model 200" },
  },
  {
    mes: 9,
    desde: 1,
    hasta: 20,
    titulo: { es: "3.er trimestre", ca: "3r trimestre" },
    detalle: { es: "IVA, IRPF y retenciones · modelos 303, 130, 111 y 115", ca: "IVA, IRPF i retencions · models 303, 130, 111 i 115" },
  },
];

const MESES: Record<Idioma, string[]> = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  ca: ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"],
};

/** «de enero» / «de gener», «d'abril», «d'octubre». */
function deMes(mes: number, i: Idioma): string {
  const nombre = MESES[i][mes];
  return i === "ca" && /^[aeiou]/.test(nombre) ? `d'${nombre}` : `de ${nombre}`;
}

export type PlazoVisible = {
  titulo: string;
  detalle: string;
  /** «1–30» y «de enero», o «Hasta el 30» y «de junio» (renta: empieza en abril). */
  dias: string;
  mes: string;
  /** Días hasta que empieza (si no ha empezado) o hasta el último día (si está abierto). */
  abierto: boolean;
  dias_restantes: number;
};

/** Fecha de hoy en Madrid (AAAA-MM-DD). Con "use cache", se refresca como mucho cada día. */
export async function hoyMadrid(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
}

const DIA = 86_400_000;

/** Los `n` próximos plazos (los abiertos primero), desde `hoy` (AAAA-MM-DD). */
export function proximosPlazos(hoy: string, i: Idioma, n = 3): PlazoVisible[] {
  const [a, m, d] = hoy.split("-").map(Number);
  const t = Date.UTC(a, m - 1, d);
  const lista = [a, a + 1].flatMap((anio) =>
    PLAZOS.map((p) => ({ p, ini: Date.UTC(anio, p.mes, p.desde), fin: Date.UTC(anio, p.mesHasta ?? p.mes, p.hasta) })),
  );
  return lista
    .filter((x) => x.fin >= t)
    .sort((x, y) => x.fin - y.fin)
    .slice(0, n)
    .map(({ p, ini, fin }) => {
      const abierto = ini <= t;
      const dias = p.mesHasta !== undefined ? `${i === "ca" ? "Fins al" : "Hasta el"} ${p.hasta}` : `${p.desde}–${p.hasta}`;
      return {
        titulo: p.titulo[i],
        detalle: p.detalle[i],
        dias,
        mes: deMes(p.mesHasta ?? p.mes, i),
        abierto,
        dias_restantes: Math.round((abierto ? fin - t : ini - t) / DIA),
      };
    });
}
