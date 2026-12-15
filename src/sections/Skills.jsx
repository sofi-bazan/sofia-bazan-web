import { useLanguage } from '../i18n/LanguageContext.jsx'
import { SKILL_GROUPS } from '../data/skills.js'
import Section from '../components/layout/Section.jsx'
import SkillBadge from '../components/cards/SkillBadge.jsx'
import GlassCard from '../components/ui/GlassCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'

// Color del borde superior de cada grupo.
const BORDER = {
  main: 'border-t-pink',
  extra: 'border-t-pink-soft',
  learning: 'border-t-pink-pale',
}
// "Principales" ocupa el ancho completo en pantallas grandes.
const SPAN = { main: 'lg:col-span-2' }

export default function Skills() {
  const { t } = useLanguage()

  return (
    <Section id="skills" title={t('skills.title')} eyebrow={t('skills.eyebrow')} className="section-glow">
      <div className="grid gap-6 lg:grid-cols-2">
        {SKILL_GROUPS.map((group, index) => (
          <Reveal key={group.id} delay={index * 120} className={SPAN[group.id] ?? ''}>
            <GlassCard className={`h-full border-t-4 ${BORDER[group.id]}`}>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold">{t(`skills.groups.${group.id}`)}</h3>
                {group.id === 'learning' && (
                  // Detalle de historieta: un cartelito "en progreso" torcido.
                  <span className="rotate-3 rounded-lg border-2 border-dashed border-pink px-2 py-0.5 font-mono text-xs text-accent">
                    {t('skills.inProgress')} <span aria-hidden="true">✏️</span>
                  </span>
                )}
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => {
                  const name = skill.name ?? t(`skills.items.${skill.key}`)
                  return <SkillBadge key={name} icon={skill.icon} name={name} />
                })}
              </ul>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
