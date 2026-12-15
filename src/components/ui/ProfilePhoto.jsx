import { useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { PHOTO_PATH } from '../../data/sections.js'
import { Squiggle, Star } from '../doodles/Doodles.jsx'

/**
 * Tu foto recortada en círculo, con aros, puntos, garabato y estrellas alrededor.
 * Si todavía no subiste public/foto.jpg, muestra tus iniciales.
 */
export default function ProfilePhoto() {
  const { t } = useLanguage()
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative size-60 sm:size-72 md:size-80">
      {/* Decoración (aria-hidden: los lectores de pantalla la ignoran) */}
      <div aria-hidden="true" className="spin-slow absolute -inset-5 rounded-full border-2 border-dashed border-pink/60" />
      <div aria-hidden="true" className="absolute -inset-2 rounded-full border border-pink-soft/40" />
      <div aria-hidden="true" className="dots absolute -top-6 -right-8 size-24" />
      <div aria-hidden="true" className="dots absolute -bottom-4 -left-6 size-16" />
      <Squiggle className="absolute -bottom-8 left-1/2 w-28 -translate-x-1/2 text-pink-soft" />
      <Star className="absolute top-0 -left-3 size-8 text-pink" />
      <Star className="absolute right-0 bottom-8 size-5 text-pink-pale" />
      <span aria-hidden="true" className="absolute top-10 -right-4 size-3 rounded-full bg-pink" />

      {failed ? (
        <div
          role="img"
          aria-label={t('about.photoAlt')}
          className="relative grid size-full place-items-center rounded-full border-4 border-pink bg-bg font-mono text-6xl font-medium text-accent"
        >
          SB
        </div>
      ) : (
        <img
          src={PHOTO_PATH}
          alt={t('about.photoAlt')}
          onError={() => setFailed(true)}
          width="320"
          height="320"
          loading="lazy"
          className="relative size-full rounded-full border-4 border-pink bg-bg object-cover"
        />
      )}
    </div>
  )
}
