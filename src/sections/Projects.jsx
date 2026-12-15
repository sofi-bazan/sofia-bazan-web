import { useLanguage } from '../i18n/LanguageContext.jsx'
import { PROJECTS } from '../data/projects.js'
import Section from '../components/layout/Section.jsx'
import ProjectCard from '../components/cards/ProjectCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projects" title={t('projects.title')} eyebrow={t('projects.eyebrow')} alt>
      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <Reveal key={project.id} delay={(index % 2) * 120}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
