const BG = { main: 'bg-bg', alt: 'bg-bg-alt' }
const FILL = { main: 'fill-bg', alt: 'fill-bg-alt' }

/**
 * Ola que separa dos secciones.
 * `from` es el fondo de la sección de arriba y `to` el de la de abajo
 * ('main' o 'alt'). `flip` da vuelta la ola horizontalmente para variar.
 */
export default function WaveDivider({ from = 'main', to = 'alt', flip = false }) {
  return (
    <div aria-hidden="true" className={`${BG[from]} leading-[0]`}>
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={`block h-10 w-full md:h-16 ${FILL[to]} ${flip ? '-scale-x-100' : ''}`}
      >
        <path d="M0,60 C240,100 480,10 720,45 C960,80 1200,20 1440,55 L1440,100 L0,100 Z" />
      </svg>
    </div>
  )
}
