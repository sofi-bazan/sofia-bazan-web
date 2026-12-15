const BG = { main: 'bg-bg', alt: 'bg-bg-alt' }
const FILL = { main: 'fill-bg', alt: 'fill-bg-alt' }

/**
 * Ola que separa dos secciones.
 * `from` es el fondo de la sección de arriba y `to` el de la de abajo ('main' o 'alt').
 * `flip` da vuelta la ola horizontalmente para variar.
 *
 * Para que la unión sea invisible:
 * - el contenedor tiene el color de la sección de ABAJO,
 * - la ola (la parte de arriba de la curva) tiene el color de la sección de ARRIBA,
 * - y se superpone 1px con cada sección (-my-px) para que no quede ninguna línea.
 */
export default function WaveDivider({ from = 'main', to = 'alt', flip = false }) {
  return (
    <div aria-hidden="true" data-divider className={`relative -my-px ${BG[to]} leading-0`}>
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={`block h-8 w-full md:h-12 ${FILL[from]} ${flip ? '-scale-x-100' : ''}`}
      >
        <path d="M0,0 L1440,0 L1440,55 C1200,20 960,80 720,45 C480,10 240,100 0,60 Z" />
      </svg>
    </div>
  )
}
