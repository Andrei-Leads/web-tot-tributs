import { formatearHorario, type SiteConfig } from "@andrei-leads/core";

/**
 * Textos fijos de la web en castellano y catalán (ysst, 10-dic-2026, mismo sistema que web-bartra).
 * Sin imports de Next: lo pueden usar también los componentes de cliente. El idioma de la petición
 * lo da `lib/idioma.ts`. Los datos del negocio están en `site.config.ts` y `site.config.ca.ts`.
 */
export const IDIOMAS = ["es", "ca"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const COOKIE_IDIOMA = "idioma";

export function esIdioma(valor: unknown): valor is Idioma {
  return typeof valor === "string" && (IDIOMAS as readonly string[]).includes(valor);
}

export function textosDe(i: Idioma) {
  return TEXTOS[i];
}

/** Público al que se dirige la asesoría (inicio): enlaza a los servicios que más le tocan. */
type Publico = { titulo: string; texto: string; puntos: string[]; servicios: string[] };
/** Bio corta de cada persona del equipo, por nombre (de su web actual). */
type Bio = Record<string, string[]>;

const ES = {
  locale: "es-ES",
  saltar: "Saltar al contenido",
  inicio: "Inicio",
  servicios: "Servicios",
  despacho: "El despacho",
  contacto: "Contacto",
  menu: "Menú",
  cerrar: "Cerrar",
  principal: "Principal",
  migas: "Migas de pan",
  llamar: "Llamar",
  al: "al",
  contactoRapido: "Contacto rápido",
  idiomaEtiqueta: "Idioma",
  escribenos: "Escríbenos por WhatsApp",
  pedirCita: "Pide cita",
  verServicios: "Ver servicios",
  verServicio: "Ver el servicio",
  todosServicios: "Todos los servicios",
  // Hero
  heroAntetitulo: "Assessoria · El Clot, Barcelona",
  heroTitulo: ["Asesoría fiscal,", "laboral y contable", "en el Clot"],
  heroLema: "Una pequeña gestoría puede marcar una gran diferencia.",
  heroTexto:
    "Llevamos los impuestos, las nóminas, la contabilidad y las herencias de autónomos, pymes y particulares. Trato directo con quien lleva tu caso.",
  tardesCita: "Tardes, con cita previa",
  // Calendario
  calendarioTitulo: "Próximos plazos",
  calendarioSub: "Calendario del contribuyente",
  proximo: "El próximo",
  faltan: (n: number) => (n === 0 ? "Empieza hoy" : n === 1 ? "Empieza mañana" : `Empieza en ${n} días`),
  enPlazo: (n: number) => (n === 0 ? "Último día hoy" : n === 1 ? "Queda 1 día" : `Quedan ${n} días`),
  calendarioNota: "Plazos generales de la Agencia Tributaria. Si el último día es festivo, pasa al siguiente hábil.",
  plazosAntetitulo: "Calendario del contribuyente",
  plazosTitulo: "Los plazos de Hacienda, siempre a la vista",
  plazosTexto:
    "Estos son los próximos vencimientos para autónomos, empresas y particulares. Si llevamos tus impuestos, nos ocupamos de ellos: te pedimos los papeles con tiempo y los presentamos en plazo.",
  plazosEnlace: "Ver el servicio fiscal",
  heroFotoPie: "Nuestro despacho, a pie de calle",
  // Públicos
  paraQuienAntetitulo: "Para quién trabajamos",
  paraQuienTitulo: "Cada cliente tiene su papeleo",
  publicos: [
    {
      titulo: "Autónomos",
      texto: "Para que solo te ocupes de tu trabajo.",
      puntos: ["Alta en Hacienda y Seguridad Social", "IVA e IRPF cada trimestre", "Libros y declaración de la renta"],
      servicios: ["fiscal", "contabilidad"],
    },
    {
      titulo: "Empresas y pymes",
      texto: "Desde la constitución hasta las cuentas anuales.",
      puntos: ["Constitución de sociedades", "Nóminas y seguros sociales", "Contabilidad e Impuesto sobre Sociedades"],
      servicios: ["laboral", "contabilidad"],
    },
    {
      titulo: "Particulares y familias",
      texto: "Los trámites que llegan una vez en la vida.",
      puntos: ["Declaración de la renta", "Herencias y donaciones", "Divorcios y comunidades de bienes"],
      servicios: ["renta", "herencias-juridico"],
    },
  ] as Publico[],
  // Servicios
  serviciosAntetitulo: "Servicios",
  serviciosTitulo: "Lo que llevamos por ti",
  serviciosTexto: "Cinco áreas, un mismo despacho. Si tu caso toca varias, lo hablas con una sola persona.",
  queIncluye: "Qué incluye",
  otrosServicios: "Otros servicios",
  hablemos: "Hablemos de tu caso",
  hablemosTexto: "Llámanos o ven al despacho. Te decimos qué necesitas y cuánto cuesta antes de empezar.",
  // Equipo
  equipoAntetitulo: "Quién te atiende",
  equipoTitulo: "Gestoras tributarias, no un centro de llamadas",
  equipoTexto: "Cuando llamas, hablas con quien lleva tus papeles.",
  bios: {
    "Ángeles Pineda": [
      "Asesora a empresas desde su creación e inscripción en los registros oficiales hasta sus obligaciones contables y tributarias, trimestrales y anuales.",
      "Especialista en planificación de la sucesión hereditaria, de empresas y de particulares.",
    ],
    "Anna Maria Soriano": [
      "Asesora a empresas y particulares en materia tributaria: IVA, IRPF, Sociedades, Sucesiones, Donaciones y plusvalías.",
      "Acompaña a empresarios y profesionales desde su alta hasta sus obligaciones contables y tributarias.",
    ],
  } as Bio,
  conocenos: "Conoce el despacho",
  // Proceso y garantías
  procesoAntetitulo: "Cómo trabajamos",
  procesoTitulo: "Sin sorpresas, de la primera llamada al último plazo",
  // Dónde
  dondeAntetitulo: "Dónde estamos",
  dondeTitulo: "En la calle del Clot, a pie de calle",
  dondeTexto: "Cerca del metro Clot (L1 y L2) y de la estación Clot-Aragó.",
  direccion: "Dirección",
  telefono: "Teléfono",
  email: "Email",
  horario: "Horario",
  comoLlegar: "Cómo llegar",
  verEnGoogle: "Ver en Google Maps",
  // CTA final
  ctaTitulo: "¿Te ayudamos con tus papeles?",
  ctaTexto: "Llámanos y cuéntanos tu caso. El presupuesto es sin compromiso.",
  // Páginas
  serviciosPaginaTitulo: "Servicios de asesoría",
  serviciosPaginaTexto:
    "Fiscal, laboral, contabilidad, herencias y renta para autónomos, pymes y particulares del Clot y de toda Barcelona.",
  despachoTitulo: "El despacho",
  despachoTexto: "Una asesoría pequeña del Clot, con trato cercano y directo.",
  nuestroEquipo: "El equipo",
  contactoTitulo: "Contacto",
  contactoTexto: "Llámanos o ven al despacho. Por la tarde te atendemos con cita previa.",
  redes: "Redes",
  // 404
  noEncontradaTitulo: "Página no encontrada",
  noEncontradaH1: "No encontramos esta página",
  noEncontradaTexto: "Puede que la dirección esté mal escrita o que la página ya no exista. Te dejamos por dónde seguir.",
  // Pie
  pieLema: "Fiscal, laboral y contable.",
  legal: "Legal",
  avisoLegal: "Aviso legal",
  privacidad: "Política de privacidad",
  cookies: "Política de cookies",
  derechos: "Todos los derechos reservados.",
  // Mensajes de WhatsApp (solo si hay `contacto.whatsapp`)
  mensajeGeneral: "Hola, os escribo desde vuestra web.",
  mensajeNoEncontrada: "Hola, he llegado a una página de vuestra web que no existe. Os quería preguntar:",
  mensajeServicio: (t: string) => `Hola, quería información sobre ${t}.`,
};

export type Textos = typeof ES;

const CA: Textos = {
  locale: "ca-ES",
  saltar: "Salta al contingut",
  inicio: "Inici",
  servicios: "Serveis",
  despacho: "El despatx",
  contacto: "Contacte",
  menu: "Menú",
  cerrar: "Tanca",
  principal: "Principal",
  migas: "Molles de pa",
  llamar: "Truca",
  al: "al",
  contactoRapido: "Contacte ràpid",
  idiomaEtiqueta: "Idioma",
  escribenos: "Escriu-nos per WhatsApp",
  pedirCita: "Demana cita",
  verServicios: "Veure els serveis",
  verServicio: "Veure el servei",
  todosServicios: "Tots els serveis",
  heroAntetitulo: "Assessoria · El Clot, Barcelona",
  heroTitulo: ["Assessoria fiscal,", "laboral i comptable", "al Clot"],
  heroLema: "Una petita gestoria pot marcar una gran diferència.",
  heroTexto:
    "Portem els impostos, les nòmines, la comptabilitat i les herències d'autònoms, pimes i particulars. Tracte directe amb qui porta el teu cas.",
  tardesCita: "Tardes, amb cita prèvia",
  calendarioTitulo: "Propers terminis",
  calendarioSub: "Calendari del contribuent",
  proximo: "El proper",
  faltan: (n: number) => (n === 0 ? "Comença avui" : n === 1 ? "Comença demà" : `Comença d'aquí a ${n} dies`),
  enPlazo: (n: number) => (n === 0 ? "Últim dia avui" : n === 1 ? "Queda 1 dia" : `Queden ${n} dies`),
  calendarioNota: "Terminis generals de l'Agència Tributària. Si l'últim dia és festiu, passa al següent dia hàbil.",
  plazosAntetitulo: "Calendari del contribuent",
  plazosTitulo: "Els terminis d'Hisenda, sempre a la vista",
  plazosTexto:
    "Aquests són els propers venciments per a autònoms, empreses i particulars. Si portem els teus impostos, ens n'ocupem: et demanem els papers amb temps i els presentem dins de termini.",
  plazosEnlace: "Veure el servei fiscal",
  heroFotoPie: "El nostre despatx, a peu de carrer",
  paraQuienAntetitulo: "Per a qui treballem",
  paraQuienTitulo: "Cada client té la seva paperassa",
  publicos: [
    {
      titulo: "Autònoms",
      texto: "Perquè només t'ocupis de la teva feina.",
      puntos: ["Alta a Hisenda i a la Seguretat Social", "IVA i IRPF cada trimestre", "Llibres i declaració de la renda"],
      servicios: ["fiscal", "contabilidad"],
    },
    {
      titulo: "Empreses i pimes",
      texto: "Des de la constitució fins als comptes anuals.",
      puntos: ["Constitució de societats", "Nòmines i assegurances socials", "Comptabilitat i Impost sobre Societats"],
      servicios: ["laboral", "contabilidad"],
    },
    {
      titulo: "Particulars i famílies",
      texto: "Els tràmits que arriben un cop a la vida.",
      puntos: ["Declaració de la renda", "Herències i donacions", "Divorcis i comunitats de béns"],
      servicios: ["renta", "herencias-juridico"],
    },
  ],
  serviciosAntetitulo: "Serveis",
  serviciosTitulo: "El que portem per tu",
  serviciosTexto: "Cinc àrees, un mateix despatx. Si el teu cas en toca diverses, ho parles amb una sola persona.",
  queIncluye: "Què inclou",
  otrosServicios: "Altres serveis",
  hablemos: "Parlem del teu cas",
  hablemosTexto: "Truca'ns o vine al despatx. Et diem què necessites i quant costa abans de començar.",
  equipoAntetitulo: "Qui t'atén",
  equipoTitulo: "Gestores tributàries, no un centre de trucades",
  equipoTexto: "Quan truques, parles amb qui porta els teus papers.",
  bios: {
    "Ángeles Pineda": [
      "Assessora empreses des de la seva creació i inscripció als registres oficials fins a les obligacions comptables i tributàries, trimestrals i anuals.",
      "Especialista en planificació de la successió hereditària, d'empreses i de particulars.",
    ],
    "Anna Maria Soriano": [
      "Assessora empreses i particulars en matèria tributària: IVA, IRPF, Societats, Successions, Donacions i plusvàlues.",
      "Acompanya empresaris i professionals des de l'alta fins a les obligacions comptables i tributàries.",
    ],
  },
  conocenos: "Coneix el despatx",
  procesoAntetitulo: "Com treballem",
  procesoTitulo: "Sense sorpreses, de la primera trucada a l'últim termini",
  dondeAntetitulo: "On som",
  dondeTitulo: "Al carrer del Clot, a peu de carrer",
  dondeTexto: "A prop del metro Clot (L1 i L2) i de l'estació Clot-Aragó.",
  direccion: "Adreça",
  telefono: "Telèfon",
  email: "Correu",
  horario: "Horari",
  comoLlegar: "Com arribar-hi",
  verEnGoogle: "Veure a Google Maps",
  ctaTitulo: "T'ajudem amb els teus papers?",
  ctaTexto: "Truca'ns i explica'ns el teu cas. El pressupost és sense compromís.",
  serviciosPaginaTitulo: "Serveis d'assessoria",
  serviciosPaginaTexto:
    "Fiscal, laboral, comptabilitat, herències i renda per a autònoms, pimes i particulars del Clot i de tot Barcelona.",
  despachoTitulo: "El despatx",
  despachoTexto: "Una assessoria petita del Clot, amb tracte proper i directe.",
  nuestroEquipo: "L'equip",
  contactoTitulo: "Contacte",
  contactoTexto: "Truca'ns o vine al despatx. A la tarda t'atenem amb cita prèvia.",
  redes: "Xarxes",
  noEncontradaTitulo: "Pàgina no trobada",
  noEncontradaH1: "No trobem aquesta pàgina",
  noEncontradaTexto: "Potser l'adreça està mal escrita o la pàgina ja no existeix. Et deixem per on continuar.",
  pieLema: "Fiscal, laboral i comptable.",
  legal: "Legal",
  avisoLegal: "Avís legal",
  privacidad: "Política de privacitat",
  cookies: "Política de galetes",
  derechos: "Tots els drets reservats.",
  mensajeGeneral: "Hola, us escric des del vostre web.",
  mensajeNoEncontrada: "Hola, he arribat a una pàgina del vostre web que no existeix. Us volia preguntar:",
  mensajeServicio: (t: string) => `Hola, voldria informació sobre ${t}.`,
};

const TEXTOS: Record<Idioma, Textos> = { es: ES, ca: CA };

/** Enlaces legales del pie con el texto en el idioma de la página (las páginas siguen en castellano). */
export function enlacesLegalesDe(i: Idioma) {
  const tx = TEXTOS[i];
  return [
    { href: "/aviso-legal", texto: tx.avisoLegal },
    { href: "/privacidad", texto: tx.privacidad },
    { href: "/cookies", texto: tx.cookies },
  ];
}

const DIAS_CA: Record<string, string> = {
  lunes: "dilluns",
  martes: "dimarts",
  miércoles: "dimecres",
  jueves: "dijous",
  viernes: "divendres",
  sábado: "dissabte",
  domingo: "diumenge",
};

/** `formatearHorario` de core (en castellano) y, en catalán, su traducción. */
export function horarioDe(horario: SiteConfig["contacto"]["horario"], i: Idioma) {
  const lineas = formatearHorario(horario);
  if (i === "es") return lineas;
  return lineas.map(({ dias, horas }) => {
    let d = dias.toLowerCase().replace(/[a-záéíóú]+/g, (p) => DIAS_CA[p] ?? p).replace(/ y /g, " i ");
    if (/^\S+ a \S+$/.test(d)) d = `de ${d}`;
    return { dias: d.charAt(0).toUpperCase() + d.slice(1), horas: horas.replace(/ y /g, " i ") };
  });
}
