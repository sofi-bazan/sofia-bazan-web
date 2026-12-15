import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CONTACT_LINKS } from '../data/contact.js'
import { ILLUSTRATIONS } from '../data/sections.js'
import Section from '../components/layout/Section.jsx'
import ContactCard from '../components/cards/ContactCard.jsx'
import { SpeechBubble, Star } from '../components/doodles/Doodles.jsx'
import IllustrationSlot from '../components/doodles/IllustrationSlot.jsx'
import Reveal from '../components/ui/Reveal.jsx'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <Section id="contact" title={t('contact.title')} eyebrow={t('contact.eyebrow')} className="section-glow">
      {/* grid-cols-1 + min-w-0: dejan que la columna se achique en celulares chicos
          (sin esto, el email largo empuja las tarjetas fuera de la pantalla). */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto]">
        <Reveal className="min-w-0">
          <p className="max-w-xl text-lg leading-relaxed text-muted">{t('contact.text')}</p>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CONTACT_LINKS.map((link) => (
              <ContactCard key={link.id} link={link} />
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="relative mx-auto flex flex-col items-center gap-6">
          <SpeechBubble className="-rotate-3">{t('contact.bubble')}</SpeechBubble>
          <Star className="absolute -top-4 -right-6 size-6 text-pink" />
          {/* Imagen recortada en círculo, con una forma orgánica punteada detrás. */}
          <div className="relative mt-2 size-52">
            <div aria-hidden="true" className="blob absolute -inset-4 border-2 border-dashed border-pink/50 bg-pink/10" />
            <div aria-hidden="true" className="dots absolute -bottom-6 -left-8 size-16" />
            <span aria-hidden="true" className="absolute top-2 -right-5 size-3 rounded-full bg-pink" />
            <IllustrationSlot
              src={ILLUSTRATIONS.contact}
              fit="cover"
              alt={t('about.photoAlt')}
              className="relative size-full rounded-full border-4 border-pink"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
