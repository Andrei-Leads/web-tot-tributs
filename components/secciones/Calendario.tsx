import { hoyMadrid, proximosPlazos } from "@/lib/calendario";
import { contexto } from "@/lib/idioma";
import { cn } from "@/lib/utils";

/**
 * «Próximos plazos»: hoja de libreta con los tres próximos vencimientos de la AEAT, el primero
 * destacado con los días que faltan. La fecha se lee en caché (como mucho, unas horas de retraso).
 */
export async function Calendario({ className }: { className?: string }) {
  const { idioma, tx } = await contexto();
  const plazos = proximosPlazos(await hoyMadrid(), idioma);
  return (
    <section aria-labelledby="calendario-titulo" className={cn("hoja-calendario relative overflow-hidden rounded-tarjeta", className)}>
      <div className="flex items-baseline justify-between gap-3 border-b border-borde py-4 pr-5 pl-[74px]">
        <h2 id="calendario-titulo" className="font-titulo text-[24px] leading-tight">
          {tx.calendarioTitulo}
        </h2>
        <p className="text-[12px] font-semibold tracking-[0.12em] text-texto-suave uppercase max-sm:hidden">{tx.calendarioSub}</p>
      </div>
      <ol>
        {plazos.map((p, i) => (
          <li key={p.titulo + p.mes} className={cn("grid grid-cols-[54px_1fr] border-b border-borde/70 last:border-b-0", i === 0 && "bg-acento/[0.06]")}>
            <div className="cifras flex flex-col items-center justify-start pt-4 text-center">
              <span className={cn("font-titulo text-[15px] leading-none", i === 0 ? "text-acento" : "text-texto-suave")}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="py-4 pr-5 pl-5">
              <p className="cifras font-titulo text-[30px] leading-none tracking-[-0.01em]">
                {p.dias} <span className="text-[20px] text-texto-suave italic">{p.mes}</span>
              </p>
              <p className="mt-2 font-semibold">{p.titulo}</p>
              <p className="text-[14px] text-texto-suave">{p.detalle}</p>
              {i === 0 && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-acento px-3 py-1 text-[13px] font-semibold text-white">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-white" />
                  {p.abierto ? tx.enPlazo(p.dias_restantes) : tx.faltan(p.dias_restantes)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="border-t border-borde py-3 pr-5 pl-[74px] text-[13px] leading-snug text-texto-suave">{tx.calendarioNota}</p>
    </section>
  );
}
