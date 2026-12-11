// Web de Assessoria Tot Tributs (El Clot, Barcelona). Diseño propio, no sale de un template de kit.
// Datos de su web actual (tottributs.cat), su ficha de Google y el BORME (CIF, registro), con permiso del
// negocio para usar sus datos y fotos (ysst, 10-dic-2026).
// PROVISIONAL (marcado abajo): email. Sin WhatsApp hasta que lo confirmen. Lista en CLIENTE-REAL.md.
// Versión en catalán: site.config.ca.ts (misma estructura y slugs). Cambia siempre los dos.
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "Assessoria Tot Tributs",
    nombreLegal: "Assessoria Tot Tributs, S.L.",
    nif: "B66866278",
    registroMercantil: "Inscrita en el Registro Mercantil de Barcelona, tomo 45581, folio 135, hoja B-492589",
    sector: "Asesoría fiscal, laboral y contable",
    descripcionCorta:
      "Asesoría fiscal, laboral, contable y jurídica en el Clot (Barcelona) para autónomos, pymes y particulares. Impuestos, nóminas, contabilidad y herencias.",
    // El JSON-LD usa «AccountingService» (components/DatosNegocio.tsx): core aún no lo tiene en su lista.
    logo: { src: "/logo/assessoria-tot-tributs.png", alt: "Assessoria Tot Tributs", origen: "cliente" },
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34936337051",
    email: "info@tottributs.example", // PROVISIONAL: su web no muestra email. Oculto en la web mientras sea .example
    direccion: { calle: "Carrer del Clot, 170-172, local 2, bajos", cp: "08026", ciudad: "Barcelona", provincia: "Barcelona" },
    horario: [{ dias: ["lunes", "miercoles", "viernes"], abre: "10:00", cierra: "14:00" }],
    coordenadas: { lat: 41.411901, lng: 2.189952 },
    urgencias24h: false,
    fichaGoogle: "https://maps.google.com/?cid=11024466184470608139",
  },
  zonas: [],
  servicios: [
    {
      titulo: "Fiscal",
      slug: "fiscal",
      descripcion: "Impuestos trimestrales y anuales de autónomos y sociedades, y la forma de tributar que mejor encaja con tu negocio.",
      contenido: [
        "Asesoramos sobre todo a pymes y autónomos, desde que crean su negocio y durante toda su vida. Antes de empezar, estudiamos la tributación más adecuada según el tipo de actividad y la estructura de la empresa.",
        "Después calculamos y presentamos tus impuestos trimestrales y anuales en plazo, y te avisamos de lo que necesitamos antes de cada vencimiento.",
        "También llevamos los impuestos que no son de cada trimestre: Patrimonio, Transmisiones Patrimoniales, Sucesiones y Donaciones o plusvalías.",
      ],
      incluye: [
        "IVA e IRPF trimestrales (pagos fraccionados y retenciones)",
        "Impuesto sobre Sociedades",
        "Declaración de la renta y Patrimonio",
        "Operaciones intracomunitarias",
        "Transmisiones Patrimoniales y Actos Jurídicos Documentados",
        "Sucesiones, Donaciones y plusvalías",
        "Estudio de la forma de tributar más adecuada",
      ],
    },
    {
      titulo: "Laboral",
      slug: "laboral",
      descripcion: "Nóminas, contratos, seguros sociales y trámites con la Seguridad Social para empresas, autónomos con trabajadores y hogares.",
      contenido: [
        "Llevamos la parte laboral de tu empresa: contratos, nóminas, cotizaciones y todo lo que hay que comunicar a la Seguridad Social cuando alguien entra, sale o se da de baja.",
        "Tramitamos las prestaciones de tus trabajadores y las tuyas como autónomo, y te representamos ante la Administración si llega una inspección o un conflicto.",
      ],
      incluye: [
        "Contratos de trabajo: alta, prórroga y finalización",
        "Nóminas y seguros sociales",
        "Altas y bajas de trabajadores y de servicio doméstico",
        "Bajas por enfermedad y accidentes de trabajo",
        "Incapacidad temporal de autónomos y servicio doméstico ante las mutuas",
        "Prestaciones de jubilación, viudedad, orfandad, nacimiento e incapacidad permanente",
        "Trabajadores extranjeros",
        "Bonificaciones a la contratación",
        "Certificados de retenciones y resúmenes anuales",
        "Inspecciones de Trabajo, conciliaciones y demandas laborales",
      ],
    },
    {
      titulo: "Contabilidad",
      slug: "contabilidad",
      descripcion: "Tu contabilidad al día: libros oficiales, amortizaciones, cierres y cuentas anuales en el Registro Mercantil.",
      contenido: [
        "Gestionamos la contabilidad de cada cliente según la estructura de su empresa: desde el archivo de documentos hasta el cierre del ejercicio.",
        "Para las sociedades, llevamos la contabilidad oficial que exige el Código de Comercio y preparamos y presentamos los libros oficiales y las cuentas anuales en el Registro Mercantil.",
        "Para autónomos, llevamos los libros con un programa que cumple lo que pide la Agencia Tributaria.",
      ],
      incluye: [
        "Contabilidad oficial según el Código de Comercio",
        "Archivo de la documentación contable",
        "Amortizaciones, ajustes y cierres contables",
        "Libros oficiales y cuentas anuales en el Registro Mercantil",
        "Libros de autónomos según los requisitos de Hacienda",
      ],
    },
    {
      titulo: "Herencias y jurídico",
      slug: "herencias-juridico",
      descripcion: "Herencias, sucesión familiar, divorcios, comunidades de bienes y sociedades, pensando en lo que se paga de impuestos.",
      contenido: [
        "Ayudamos a proteger el patrimonio de la empresa y de la familia: constituimos sociedades y planificamos la sucesión familiar, para decidir cómo repartir los bienes entre hijos, familiares y herederos, en vida o después.",
        "Somos especialistas en liquidación de herencias, divorcios, creación y disolución de comunidades de bienes y condominios. Lo miramos siempre con el enfoque fiscal, porque elegir bien la fórmula puede suponer un gran ahorro.",
      ],
      incluye: [
        "Liquidación de herencias",
        "Planificación de la sucesión familiar y de la empresa",
        "Donaciones en vida",
        "Divorcios: reparto de bienes y sus impuestos",
        "Creación y disolución de comunidades de bienes",
        "Extinción de condominios",
        "Constitución de sociedades",
      ],
    },
    {
      titulo: "Declaración de la renta",
      slug: "renta",
      descripcion: "Preparamos y presentamos tu declaración de la renta, y la de Patrimonio si te toca, revisando lo que el borrador no sabe.",
      contenido: [
        "Cada campaña de la renta preparamos la declaración de particulares, autónomos y pensionistas. Revisamos el borrador de Hacienda con tus papeles y la presentamos por ti.",
        "Si tienes alquileres, has vendido una vivienda, has recibido una herencia o has cambiado de situación familiar, es cuando más conviene que la mire alguien.",
      ],
      incluye: [
        "Revisión del borrador con tus documentos",
        "Deducciones estatales y de Cataluña",
        "Alquileres, venta de inmuebles y herencias",
        "Impuesto sobre el Patrimonio",
        "Presentación telemática",
      ],
    },
  ],
  trabajos: [],
  resenas: [],
  proceso: [
    { titulo: "Nos llamas o vienes", texto: "Por teléfono o en el despacho de la calle del Clot. Nos cuentas tu caso." },
    { titulo: "Lo miramos contigo", texto: "Vemos tus papeles y qué te toca presentar, y cuándo." },
    { titulo: "Presupuesto sin compromiso", texto: "Te decimos qué haremos y cuánto cuesta antes de empezar." },
    { titulo: "Nos ocupamos de los plazos", texto: "Te pedimos lo que haga falta antes de cada vencimiento y lo presentamos." },
  ],
  acreditaciones: [],
  // Del cartel de su puerta (foto de su ficha de Google). Confirmar con ellas.
  garantias: ["Presupuesto sin compromiso", "Servicio a domicilio", "Tardes con cita previa"],
  marcas: [],
  empresa: {
    historia: [
      "Tot Tributs es una asesoría del barrio del Clot, en Barcelona. Llevamos la parte fiscal, laboral, contable y jurídica de autónomos, pymes y particulares.",
      "Nuestro equipo reúne a gestoras tributarias, abogados y graduados sociales con una amplia experiencia en asesoría fiscal, laboral y jurídica.",
      "Queremos aligerar los problemas que tiene el empresario en su día a día con la Administración. Por eso mantenemos una relación cercana e inmediata con nuestros clientes y nos preocupamos por sus negocios, para que crezcan.",
    ],
    imagenes: [],
    equipo: [
      { nombre: "Ángeles Pineda", cargo: "Graduada tributaria · Área fiscal", foto: { src: "/fotos/angeles-pineda.webp", alt: "Ángeles Pineda", origen: "cliente" } },
      { nombre: "Anna Maria Soriano", cargo: "Graduada tributaria · Área fiscal y contable", foto: { src: "/fotos/anna-maria-soriano.webp", alt: "Anna Maria Soriano", origen: "cliente" } },
    ],
  },
  imagenesHero: [{ src: "/fotos/despacho-equipo.webp", alt: "El equipo de Tot Tributs trabajando en el despacho de la calle del Clot", origen: "cliente" }],
  galeria: [],
  preguntas: [],
  marca: {},
  seo: {
    titulo: "Tot Tributs · Asesoría fiscal, laboral y contable",
    descripcion:
      "Asesoría fiscal, laboral, contable y jurídica en el Clot (Barcelona): impuestos, nóminas, contabilidad, renta y herencias para autónomos, pymes y particulares.",
    url: "https://web-tot-tributs.vercel.app",
    indexar: false,
  },
  analitica: { vercel: true },
  redes: { facebook: "https://www.facebook.com/assesoriaTotTributs" },
});
