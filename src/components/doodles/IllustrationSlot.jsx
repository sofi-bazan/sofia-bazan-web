import { useState } from 'react'
import { FiImage } from 'react-icons/fi'

/**
 * Lugar reservado para una ilustración tuya (de public/ilustraciones/).
 *
 * - Si el archivo existe, se muestra.
 * - Si no existe: mientras desarrollás (npm run dev) se ve un recuadro punteado
 *   con el nombre del archivo esperado; en el sitio publicado no se ve nada,
 *   así los reclutadores nunca ven un placeholder.
 *
 * `alt` vacío = la imagen es decorativa y los lectores de pantalla la saltean.
 * `fit`: 'contain' muestra la imagen entera; 'cover' la recorta para llenar el espacio
 * (sirve para fotos en círculo).
 */
export default function IllustrationSlot({ src, alt = '', fit = 'contain', className = '' }) {
  const [missing, setMissing] = useState(false)

  if (missing) {
    if (!import.meta.env.DEV) return null
    return (
      <div
        className={`grid place-items-center rounded-3xl border-2 border-dashed border-pink/50 p-6 text-center text-sm text-muted ${className}`}
      >
        <div>
          <FiImage aria-hidden="true" size={28} className="mx-auto mb-2 text-accent" />
          <p>Ilustración pendiente</p>
          <code className="font-mono text-xs">public{src}</code>
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setMissing(true)}
      loading="lazy"
      className={`${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
    />
  )
}
