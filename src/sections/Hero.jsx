import { FiArrowDown, FiDownload, FiFolder, FiGlobe, FiMapPin } from 'react-icons/fi'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { PROJECTS } from '../data/projects.js'
import { CV_PATH, ILLUSTRATIONS } from '../data/sections.js'
import { MarkerUnderline, SpeechBubble, Squiggle, Star } from '../components/doodles/Doodles.jsx'
import IllustrationSlot from '../components/doodles/IllustrationSlot.jsx'
import StatCard from '../components/cards/StatCard.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'

export default function Hero() {
  const { t } = useLanguage()

  // Datos reales: la cantidad de proyectos se calcula sola desde projects.js.
  const stats = [
    { icon: FiFolder, value: PROJECTS.length, label: t('hero.stats.projects') },
    { icon: FiGlobe, value: 'B2', label: t('hero.stats.english') },
  ]

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="hero-bg relative overflow-hidden pt-28 pb-10 md:pt-36 md:pb-14"
    >
      {/* Decoración de fondo */}
      <div aria-hidden="true" className="dots absolute top-28 right-[8%] size-32 opacity-40" />
      <Star className="absolute top-36 left-[6%] hidden size-6 text-pink-soft md:block" />
      <Star className="absolute bottom-16 left-[45%] size-4 text-pink-pale" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Reveal>
            <SpeechBubble>
              {t('hero.greeting')} <span aria-hidden="true">👋</span>
            </SpeechBubble>
          </Reveal>

          <Reveal delay={100}>
            <h1 id="home-title" className="mt-7 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              {t('hero.iam')}{' '}
              <MarkerUnderline nowrap>
                <span className="text-accent">Sofía Bazán</span>
              </MarkerUnderline>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-5 font-mono text-lg sm:text-xl">{t('hero.role')}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{t('hero.tagline')}</p>
            <p className="mt-3 flex items-center gap-2 text-muted">
              <FiMapPin aria-hidden="true" className="shrink-0 text-accent" />
              {t('hero.location')}
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects" icon={FiArrowDown}>
              {t('hero.ctaProjects')}
            </Button>
            <Button href={CV_PATH} download variant="outline" icon={FiDownload}>
              {t('common.downloadCv')}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={400} className="flex flex-col items-center gap-6">
          {/* Ilustración con decoración alrededor: mancha rosa, puntos, estrella,
              garabato y una sombra abajo, como si estuviera "apoyada". */}
          <div className="relative grid w-full max-w-60 place-items-center px-4 pt-4 pb-6 sm:max-w-65 lg:max-w-75">
            <div aria-hidden="true" className="blob absolute inset-x-0 top-2 bottom-4 border-2 border-pink/40 bg-pink/15" />
            <div aria-hidden="true" className="dots absolute -top-2 -left-3 size-16" />
            <Star className="absolute top-0 right-3 size-6 text-pink" />
            <Squiggle className="absolute bottom-10 -left-6 w-16 -rotate-12 text-pink-soft" />
            <div aria-hidden="true" className="absolute bottom-3 h-4 w-3/5 rounded-[50%] bg-black/25 blur-sm" />
            <IllustrationSlot src={ILLUSTRATIONS.hero} className="relative h-auto max-h-56 w-full" />
          </div>
          <ul aria-label={t('hero.statsLabel')} className="grid w-full grid-cols-2 gap-3 lg:flex lg:flex-col lg:gap-4">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                {...stat}
                // En pantallas grandes, cada tarjeta queda un poco corrida: efecto "escalera".
                className={['lg:mr-10', 'lg:ml-10'][index]}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
