import { FiBookOpen, FiBriefcase } from 'react-icons/fi'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import GlassCard from '../ui/GlassCard.jsx'
import Reveal from '../ui/Reveal.jsx'
import Tag from '../ui/Tag.jsx'

const ICONS = { work: FiBriefcase, education: FiBookOpen }

// Un punto de la línea de tiempo. Va dentro de una lista ordenada (<ol>).
export default function TimelineItem({ item, delay = 0 }) {
  const { t } = useLanguage()
  const Icon = ICONS[item.type]
  const base = `experience.items.${item.id}`

  return (
    <Reveal as="li" delay={delay} className="relative">
      {/* Círculo con icono, centrado sobre la línea vertical */}
      <span
        aria-hidden="true"
        className="absolute top-5 -left-[calc(3.25rem-1px)] grid size-10 place-items-center rounded-full border-2 border-pink bg-bg text-accent"
      >
        <Icon size={18} />
      </span>

      <GlassCard>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="font-mono text-sm text-accent">{t(`${base}.period`)}</p>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
            {t(`experience.types.${item.type}`)}
          </span>
        </div>
        <h3 className="mt-2 text-lg font-semibold">{t(`${base}.title`)}</h3>
        <p className="text-muted">{t(`${base}.org`)}</p>
        <p className="mt-3 leading-relaxed">{t(`${base}.description`)}</p>
        {item.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </ul>
        )}
      </GlassCard>
    </Reveal>
  )
}
