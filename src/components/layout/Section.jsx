import { MarkerUnderline } from '../doodles/Doodles.jsx'
import Reveal from '../ui/Reveal.jsx'

/**
 * Contenedor común de todas las secciones: espaciado, ancho máximo,
 * color de fondo y título (con subrayado tipo marcador).
 *
 * - `alt`: usa el fondo alternativo (#1a1b27 en modo oscuro) para que las
 *   secciones se distingan una de otra.
 * - `eyebrow`: texto chiquito en monoespaciada que va arriba del título.
 */
export default function Section({ id, title, eyebrow, alt = false, className = '', children }) {
  const titleId = `${id}-title`

  return (
    <section
      id={id}
      aria-labelledby={title ? titleId : undefined}
      className={`relative scroll-mt-24 overflow-hidden py-12 md:py-16 ${alt ? 'bg-bg-alt' : 'bg-bg'} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5">
        {title && (
          <Reveal as="header" className="mb-10 text-center md:mb-12">
            {eyebrow && <p className="mb-2 font-mono text-sm text-accent">{eyebrow}</p>}
            <h2 id={titleId} className="text-3xl font-bold md:text-4xl">
              <MarkerUnderline>{title}</MarkerUnderline>
            </h2>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
