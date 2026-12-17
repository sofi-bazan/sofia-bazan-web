import { FiExternalLink, FiFolder, FiGithub, FiUser, FiUsers, FiZap } from 'react-icons/fi'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { isPending } from '../../utils/links.js'
import GlassCard from '../ui/GlassCard.jsx'
import Button from '../ui/Button.jsx'
import Tag from '../ui/Tag.jsx'

export default function ProjectCard({ project }) {
  const { t } = useLanguage()
  const base = `projects.items.${project.id}`
  const title = t(`${base}.title`)
  // `role` es una lista en es.js / en.js; si el proyecto no la tiene, no se muestra.
  const role = t(`${base}.role`)

  return (
    <GlassCard as="article" className={`flex h-full flex-col border-t-4 border-t-pink ${project.wide ? 'md:p-8' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <FiFolder aria-hidden="true" size={28} className="text-accent" />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink/10 px-3 py-1 font-mono text-xs text-accent">
          {project.team ? <FiUsers aria-hidden="true" /> : <FiUser aria-hidden="true" />}
          {project.team ? t('projects.team') : t('projects.solo')}
        </span>
      </div>

      <h3 className={`mt-5 font-semibold ${project.wide ? 'text-2xl' : 'text-xl'}`}>{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{t(`${base}.description`)}</p>

      {project.aiNote && (
        <p className="mt-4 flex gap-2 rounded-xl border border-dashed border-pink/50 p-3 text-sm">
          <FiZap aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
          {t(`${base}.aiNote`)}
        </p>
      )}

      {Array.isArray(role) && (
        <div className="mt-5">
          <h4 className="font-mono text-sm text-accent">{t('projects.myRole')}</h4>
          <ul className="mt-2 space-y-1.5">
            {role.map((item) => (
              <li key={item} className="flex gap-2 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-pink" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul aria-label={t('projects.techLabel')} className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </ul>

      {/* mt-auto empuja los botones al fondo, así quedan alineados entre tarjetas */}
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {project.demo !== null && (
          <Button
            href={project.demo}
            disabled={isPending(project.demo)}
            disabledTitle={t('common.pendingLink')}
            size="sm"
            icon={FiExternalLink}
          >
            {t(`projects.${project.demoLabel ?? 'demo'}`)}
            <span className="sr-only"> – {title}</span>
          </Button>
        )}
        {/* Con `repo: null` el botón de Repositorio no aparece. */}
        {project.repo !== null && (
          <Button
            href={project.repo}
            disabled={isPending(project.repo)}
            disabledTitle={t('common.pendingLink')}
            variant="outline"
            size="sm"
            icon={FiGithub}
          >
            {t('projects.repo')}
            <span className="sr-only"> – {title}</span>
          </Button>
        )}
      </div>
    </GlassCard>
  )
}
