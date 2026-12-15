import { FiClock, FiDownload, FiGlobe, FiMail, FiMapPin } from 'react-icons/fi'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { EMAIL } from '../data/contact.js'
import { CV_PATH } from '../data/sections.js'
import Section from '../components/layout/Section.jsx'
import Button from '../components/ui/Button.jsx'
import ProfilePhoto from '../components/ui/ProfilePhoto.jsx'
import Reveal from '../components/ui/Reveal.jsx'

export default function About() {
  const { t } = useLanguage()

  const info = [
    { icon: FiMapPin, label: t('about.info.location'), value: t('about.info.locationValue') },
    {
      icon: FiMail,
      label: t('about.info.email'),
      value: (
        <a href={`mailto:${EMAIL}`} className="break-all underline-offset-4 hover:text-accent hover:underline">
          {EMAIL}
        </a>
      ),
    },
    { icon: FiGlobe, label: t('about.info.languages'), value: t('about.info.languagesValue') },
    { icon: FiClock, label: t('about.info.availability'), value: t('about.info.availabilityValue') },
  ]

  return (
    <Section id="about" title={t('about.title')} eyebrow={t('about.eyebrow')} alt>
      <div className="grid items-center gap-16 md:grid-cols-[auto_1fr]">
        <Reveal className="mx-auto py-6">
          <ProfilePhoto />
        </Reveal>

        <Reveal delay={150}>
          <p className="text-lg leading-relaxed">{t('about.p1')}</p>
          <p className="mt-4 leading-relaxed text-muted">{t('about.p2')}</p>

          {/* Tabla de datos: <dl> es la etiqueta HTML para pares "dato: valor".
              gap-px + fondo de color dibujan las líneas entre celdas. */}
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3 bg-bg-alt p-4">
                <Icon aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                <div className="min-w-0">
                  <dt className="font-mono text-xs tracking-wide text-muted uppercase">{label}</dt>
                  <dd className="mt-0.5 font-medium">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <Button href={CV_PATH} download icon={FiDownload} className="mt-8">
            {t('common.downloadCv')}
          </Button>
        </Reveal>
      </div>
    </Section>
  )
}
