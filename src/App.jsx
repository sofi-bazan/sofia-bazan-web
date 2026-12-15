import { useLanguage } from './i18n/LanguageContext.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import WaveDivider from './components/layout/WaveDivider.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Certifications from './sections/Certifications.jsx'
import Contact from './sections/Contact.jsx'

// Arma la página: navbar, secciones en orden (con olas entre ellas) y footer.
// Los fondos se alternan: 'main' (#0D1117) y 'alt' (#1a1b27).
export default function App() {
  const { t } = useLanguage()

  return (
    <>
      {/* Primer elemento al apretar Tab: permite saltear la navbar. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-pink focus:px-4 focus:py-2 focus:text-night"
      >
        {t('skipLink')}
      </a>

      <Navbar />

      {/* tabIndex={-1}: permite que "Saltar al contenido" mueva el foco acá. */}
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <WaveDivider from="main" to="alt" />
        <About />
        <WaveDivider from="alt" to="main" flip />
        <Skills />
        <WaveDivider from="main" to="alt" />
        <Projects />
        <WaveDivider from="alt" to="main" flip />
        <Experience />
        <WaveDivider from="main" to="alt" />
        <Certifications />
        <WaveDivider from="alt" to="main" flip />
        <Contact />
      </main>

      <WaveDivider from="main" to="alt" />
      <Footer />
    </>
  )
}
