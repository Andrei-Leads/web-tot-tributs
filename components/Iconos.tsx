/** Iconos de trazo. Decorativos: `aria-hidden`. WhatsApp: `LogoWhatsApp` de core. */
type P = { tamano?: number; className?: string };

function Trazo({ tamano = 18, className, children }: P & { children: React.ReactNode }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className ?? "flex-none"}>
      {children}
    </svg>
  );
}

export function IconoTelefono(p: P) {
  return (
    <Trazo {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </Trazo>
  );
}

export function IconoFlecha(p: P) {
  return (
    <Trazo {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Trazo>
  );
}

export function IconoCheck(p: P) {
  return (
    <Trazo {...p}>
      <path d="M20 6 9 17l-5-5" />
    </Trazo>
  );
}

export function IconoReloj(p: P) {
  return (
    <Trazo {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Trazo>
  );
}

export function IconoPin(p: P) {
  return (
    <Trazo {...p}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Trazo>
  );
}
