// Dibujos estilo "hecho a mano" (SVG simples). Son decorativos:
// todos llevan aria-hidden para que los lectores de pantalla los ignoren.

/** Estrellita de 4 puntas. El color se controla con `text-...` en className. */
export function Star({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`twinkle ${className}`} fill="currentColor">
      <path d="M12 0c.9 7.2 3.8 10.6 12 12-8.2 1.4-11.1 4.8-12 12-.9-7.2-3.8-10.6-12-12C8.2 10.6 11.1 7.2 12 0Z" />
    </svg>
  )
}

/** Línea ondulada tipo garabato. */
export function Squiggle({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 20" className={className} fill="none">
      <path
        d="M2 10c10-12 18 12 28 0s18 12 28 0 18 12 28 0 18 12 30 0"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Subrayado tipo marcador debajo de un texto. `nowrap` evita que el texto se corte en dos líneas. */
export function MarkerUnderline({ children, nowrap = false }) {
  return (
    <span className={`relative inline-block ${nowrap ? 'whitespace-nowrap' : ''}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="absolute -bottom-1 left-0 h-[0.3em] w-full text-pink-soft/80"
        fill="none"
      >
        <path d="M3 9C45 3 110 3 197 7" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </span>
  )
}

/** Globo de diálogo de historieta: borde rosa, sombra "dura" y colita abajo. */
export function SpeechBubble({ children, className = '' }) {
  return (
    <span
      className={`relative inline-flex items-center gap-2 rounded-2xl border-2 border-pink bg-bg px-4 py-1.5 font-mono text-sm font-medium text-accent shadow-[4px_4px_0_0_#ff69b4] ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute -bottom-2.25 left-6 size-4 rotate-45 border-r-2 border-b-2 border-pink bg-bg"
      />
    </span>
  )
}
