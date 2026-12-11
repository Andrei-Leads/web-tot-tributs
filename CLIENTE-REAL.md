# Assessoria Tot Tributs: estado de la web (10-dic-2026)

Web propia (no sale de un template de kit) para Assessoria Tot Tributs, S.L., C/ Clot 170-172, local 2, 08026 Barcelona. Diseño «despacho de barrio»: papel, tinta azul (de su logo de franjas), Newsreader + Instrument Sans, hero tipográfico con «Próximos plazos» (calendario del contribuyente que se actualiza solo).

- **Permiso:** el negocio dio permiso para usar sus datos y fotos (ysst, 10-dic-2026). Llegó recomendado por otro lead.
- **Idiomas:** castellano y catalán en la misma URL (cookie `idioma` + `proxy.ts` → `app/[lang]`, como web-bartra). Textos fijos en `lib/diccionario.ts` (también las bios del equipo y los públicos); datos en `site.config.ts` y `site.config.ca.ts`: **cambia siempre los dos**. Las legales (texto de core) van en castellano.
- **Fuentes de los datos:** su web actual (servicios, equipo, horario), su ficha de Google (coordenadas, cartel de la puerta) y el BORME (CIF B66866278, registro). Informes en la carpeta del proyecto `demos/tot-tributs/investigacion/`.

## Provisional o por confirmar con ellas

- [ ] **Email:** su web no lo muestra. Está `info@tottributs.example` y no se enseña en la web (`emailVisible`). Las legales de core lo muestran: cámbialo antes de publicar.
- [ ] **WhatsApp:** sin número. Con `contacto.whatsapp`, salen los botones de WhatsApp (logotipo oficial de core) en hero, fichas, CTA y barra móvil.
- [ ] **Segundo teléfono** 93 244 06 85 (sale en un directorio): ¿es suyo?
- [ ] **Años de experiencia:** su web dice «22 años»; la SL es de 2016. La web nueva no da cifra. Con el año real, `negocio.anioFundacion`.
- [x] **Logo:** el oficial de tottributs.cat (`public/logo/assessoria-tot-tributs.png`, ysst 11-dic) en cabecera, pie y favicon (`app/icon.png`, el icono de libros). Solo existe a 240 × 63 px: pedir el original grande o en SVG y cambiar el archivo.
- [ ] **Servicio «Declaración de la renta»** y sus puntos: deducido de que hacen IRPF y de su cartel de la campaña de la renta. Confirmar.
- [ ] **Garantías** («Presupuesto sin compromiso», «Servicio a domicilio», «Tardes con cita previa»): del cartel de su puerta (foto de Google de 2018). Confirmar que siguen.
- [ ] **«Cerca del metro Clot (L1 y L2) y de la estación Clot-Aragó»** (`dondeTexto`): comprobado solo por distancia en el mapa (~300 m).
- [ ] **Equipo:** su web dice que hay «abogados y graduados sociales», pero solo nombra a dos graduadas tributarias. ¿Quién lleva laboral y jurídico? ¿Más personas?
- [ ] **Términos laborales:** se modernizaron (TC1/TC2 → seguros sociales; «Magistratura» → demandas laborales). Revisar con ellas.
- [ ] **Reseñas:** Google les da 5,0, pero no se pudieron leer sin sesión. Sin `resenas` ni `valoracion` no sale la sección.
- [ ] **Calendario de plazos:** plazos generales de la AEAT (303/130/111/115, renta, Sociedades). Revisar cada año si Hacienda cambia algo (`lib/calendario.ts`).

## Técnico

- Core `^0.9.0`. El JSON-LD lleva `@type: AccountingService` (`components/DatosNegocio.tsx`), porque `tipoSchema` de core no lo admite todavía (pendiente en core).
- `seo.indexar: false` y `seo.url` `https://web-tot-tributs.vercel.app` hasta que sea su web de verdad (entonces, su dominio `tottributs.cat` e `indexar: true`).
- `analitica.vercel: true`: activar Analytics en Vercel antes del primer despliegue.
- Mapa de Google con el aviso de cookies de core (`<MapaGoogle>` en inicio y /contacto).
- Fotos del equipo: `public/fotos/*.webp` (calidad 90), enviadas por ysst.
