import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CERTIFICATIONS } from '../data/certifications.js'
import Section from '../components/layout/Section.jsx'
import CertificationCard from '../components/cards/CertificationCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'

export default function Certifications() {
  const { t } = useLanguage()

  return (
    <Section id="certifications" title={t('certifications.title')} eyebrow={t('certifications.eyebrow')} alt>
      <Reveal as="ul" className="grid gap-5 sm:grid-cols-2">
        {CERTIFICATIONS.map((certification) => (
          <CertificationCard key={certification.id} certification={certification} />
        ))}
      </Reveal>
    </Section>
  )
}
