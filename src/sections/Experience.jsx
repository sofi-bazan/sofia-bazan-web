import { useLanguage } from '../i18n/LanguageContext.jsx'
import { TIMELINE } from '../data/experience.js'
import Section from '../components/layout/Section.jsx'
import TimelineItem from '../components/cards/TimelineItem.jsx'

export default function Experience() {
  const { t } = useLanguage()

  return (
    <Section id="experience" title={t('experience.title')} eyebrow={t('experience.eyebrow')}>
      {/* La línea punteada vertical es el borde izquierdo de la lista. */}
      <ol className="mx-auto max-w-3xl space-y-10 border-l-2 border-dashed border-pink/50 pl-8">
        {TIMELINE.map((item, index) => (
          <TimelineItem key={item.id} item={item} delay={index * 120} />
        ))}
      </ol>
    </Section>
  )
}
