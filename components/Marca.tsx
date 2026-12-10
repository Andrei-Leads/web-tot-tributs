import { cn } from "@/lib/utils";

/**
 * Marca provisional: tres franjas (como las de su logo actual) + «Tot Tributs» en serif. Cuando
 * llegue su logo en buena resolución, va en `negocio.logo` y se pinta aquí.
 */
export function Marca({ className, claro }: { className?: string; claro?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true" className="flex-none">
        <rect x="0" y="0" width="26" height="4.5" rx="1" className={claro ? "fill-white" : "fill-primario"} />
        <rect x="0" y="8.75" width="19" height="4.5" rx="1" className={claro ? "fill-white/75" : "fill-primario/75"} />
        <rect x="0" y="17.5" width="12" height="4.5" rx="1" className="fill-acento" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("text-[10.5px] font-semibold tracking-[0.2em] uppercase", claro ? "text-white/70" : "text-texto-suave")}>Assessoria</span>
        <span className="font-titulo text-[23px] tracking-[-0.01em]">Tot Tributs</span>
      </span>
    </span>
  );
}
