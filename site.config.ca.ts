// VERSIÓ EN CATALÀ de site.config.ts (10-dic-2026). Mateixa estructura, slugs i rutes.
// Canvia sempre els dos fitxers. Provisional: email (vegeu site.config.ts i CLIENTE-REAL.md).
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "Assessoria Tot Tributs",
    nombreLegal: "Assessoria Tot Tributs, S.L.",
    nif: "B66866278",
    registroMercantil: "Inscrita en el Registro Mercantil de Barcelona, tomo 45581, folio 135, hoja B-492589",
    sector: "Assessoria fiscal, laboral i comptable",
    descripcionCorta:
      "Assessoria fiscal, laboral, comptable i jurídica al Clot (Barcelona) per a autònoms, pimes i particulars. Impostos, nòmines, comptabilitat i herències.",
    logo: { src: "/logo/assessoria-tot-tributs.png", alt: "Assessoria Tot Tributs", origen: "cliente" },
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34936337051",
    email: "info@tottributs.example", // PROVISIONAL
    direccion: { calle: "Carrer del Clot, 170-172, local 2, baixos", cp: "08026", ciudad: "Barcelona", provincia: "Barcelona" },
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
      descripcion: "Impostos trimestrals i anuals d'autònoms i societats, i la manera de tributar que millor encaixa amb el teu negoci.",
      contenido: [
        "Assessorem sobretot pimes i autònoms, des que creen el negoci i durant tota la seva vida. Abans de començar, estudiem la tributació més adequada segons el tipus d'activitat i l'estructura de l'empresa.",
        "Després calculem i presentem els teus impostos trimestrals i anuals dins de termini, i t'avisem del que necessitem abans de cada venciment.",
        "També portem els impostos que no són de cada trimestre: Patrimoni, Transmissions Patrimonials, Successions i Donacions o plusvàlues.",
      ],
      incluye: [
        "IVA i IRPF trimestrals (pagaments fraccionats i retencions)",
        "Impost sobre Societats",
        "Declaració de la renda i Patrimoni",
        "Operacions intracomunitàries",
        "Transmissions Patrimonials i Actes Jurídics Documentats",
        "Successions, Donacions i plusvàlues",
        "Estudi de la manera de tributar més adequada",
      ],
    },
    {
      titulo: "Laboral",
      slug: "laboral",
      descripcion: "Nòmines, contractes, assegurances socials i tràmits amb la Seguretat Social per a empreses, autònoms amb treballadors i llars.",
      contenido: [
        "Portem la part laboral de la teva empresa: contractes, nòmines, cotitzacions i tot el que s'ha de comunicar a la Seguretat Social quan algú entra, surt o està de baixa.",
        "Tramitem les prestacions dels teus treballadors i les teves com a autònom, i et representem davant l'Administració si arriba una inspecció o un conflicte.",
      ],
      incluye: [
        "Contractes de treball: alta, pròrroga i finalització",
        "Nòmines i assegurances socials",
        "Altes i baixes de treballadors i de servei domèstic",
        "Baixes per malaltia i accidents de treball",
        "Incapacitat temporal d'autònoms i servei domèstic davant les mútues",
        "Prestacions de jubilació, viduïtat, orfandat, naixement i incapacitat permanent",
        "Treballadors estrangers",
        "Bonificacions a la contractació",
        "Certificats de retencions i resums anuals",
        "Inspeccions de Treball, conciliacions i demandes laborals",
      ],
    },
    {
      titulo: "Comptabilitat",
      slug: "contabilidad",
      descripcion: "La teva comptabilitat al dia: llibres oficials, amortitzacions, tancaments i comptes anuals al Registre Mercantil.",
      contenido: [
        "Gestionem la comptabilitat de cada client segons l'estructura de la seva empresa: des de l'arxiu de documents fins al tancament de l'exercici.",
        "Per a les societats, portem la comptabilitat oficial que exigeix el Codi de Comerç i preparem i presentem els llibres oficials i els comptes anuals al Registre Mercantil.",
        "Per als autònoms, portem els llibres amb un programa que compleix el que demana l'Agència Tributària.",
      ],
      incluye: [
        "Comptabilitat oficial segons el Codi de Comerç",
        "Arxiu de la documentació comptable",
        "Amortitzacions, ajustos i tancaments comptables",
        "Llibres oficials i comptes anuals al Registre Mercantil",
        "Llibres d'autònoms segons els requisits d'Hisenda",
      ],
    },
    {
      titulo: "Herències i jurídic",
      slug: "herencias-juridico",
      descripcion: "Herències, successió familiar, divorcis, comunitats de béns i societats, pensant en el que es paga d'impostos.",
      contenido: [
        "Ajudem a protegir el patrimoni de l'empresa i de la família: constituïm societats i planifiquem la successió familiar, per decidir com repartir els béns entre fills, familiars i hereus, en vida o després.",
        "Som especialistes en liquidació d'herències, divorcis, creació i dissolució de comunitats de béns i condominis. Ho mirem sempre amb l'enfocament fiscal, perquè triar bé la fórmula pot suposar un gran estalvi.",
      ],
      incluye: [
        "Liquidació d'herències",
        "Planificació de la successió familiar i de l'empresa",
        "Donacions en vida",
        "Divorcis: repartiment de béns i els seus impostos",
        "Creació i dissolució de comunitats de béns",
        "Extinció de condominis",
        "Constitució de societats",
      ],
    },
    {
      titulo: "Declaració de la renda",
      slug: "renta",
      descripcion: "Preparem i presentem la teva declaració de la renda, i la de Patrimoni si et toca, revisant el que l'esborrany no sap.",
      contenido: [
        "Cada campanya de la renda preparem la declaració de particulars, autònoms i pensionistes. Revisem l'esborrany d'Hisenda amb els teus papers i la presentem per tu.",
        "Si tens lloguers, has venut un habitatge, has rebut una herència o has canviat de situació familiar, és quan més convé que la miri algú.",
      ],
      incluye: [
        "Revisió de l'esborrany amb els teus documents",
        "Deduccions estatals i de Catalunya",
        "Lloguers, venda d'immobles i herències",
        "Impost sobre el Patrimoni",
        "Presentació telemàtica",
      ],
    },
  ],
  trabajos: [],
  resenas: [],
  proceso: [
    { titulo: "Ens truques o vens", texto: "Per telèfon o al despatx del carrer del Clot. Ens expliques el teu cas." },
    { titulo: "Ho mirem amb tu", texto: "Veiem els teus papers i què et toca presentar, i quan." },
    { titulo: "Pressupost sense compromís", texto: "Et diem què farem i quant costa abans de començar." },
    { titulo: "Ens ocupem dels terminis", texto: "Et demanem el que calgui abans de cada venciment i ho presentem." },
  ],
  acreditaciones: [],
  garantias: ["Pressupost sense compromís", "Servei a domicili", "Tardes amb cita prèvia"],
  marcas: [],
  empresa: {
    historia: [
      "Tot Tributs és una assessoria del barri del Clot, a Barcelona. Portem la part fiscal, laboral, comptable i jurídica d'autònoms, pimes i particulars.",
      "El nostre equip reuneix gestores tributàries, advocats i graduats socials amb una àmplia experiència en assessoria fiscal, laboral i jurídica.",
      "Volem alleugerir els problemes que té l'empresari en el seu dia a dia amb l'Administració. Per això mantenim una relació propera i immediata amb els nostres clients i ens preocupem pels seus negocis, perquè creixin.",
    ],
    imagenes: [],
    equipo: [
      { nombre: "Ángeles Pineda", cargo: "Graduada tributària · Àrea fiscal", foto: { src: "/fotos/angeles-pineda.webp", alt: "Ángeles Pineda", origen: "cliente" } },
      { nombre: "Anna Maria Soriano", cargo: "Graduada tributària · Àrea fiscal i comptable", foto: { src: "/fotos/anna-maria-soriano.webp", alt: "Anna Maria Soriano", origen: "cliente" } },
    ],
  },
  imagenesHero: [{ src: "/fotos/despacho-equipo.webp", alt: "L'equip de Tot Tributs treballant al despatx del carrer del Clot", origen: "cliente" }],
  galeria: [],
  preguntas: [],
  marca: {},
  seo: {
    titulo: "Tot Tributs · Assessoria fiscal, laboral i comptable",
    descripcion:
      "Assessoria fiscal, laboral, comptable i jurídica al Clot (Barcelona): impostos, nòmines, comptabilitat, renda i herències per a autònoms, pimes i particulars.",
    url: "https://web-tot-tributs.vercel.app",
    indexar: false,
  },
  analitica: { vercel: true },
  redes: { facebook: "https://www.facebook.com/assesoriaTotTributs" },
});
