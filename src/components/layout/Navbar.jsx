import { useEffect, useRef, useState } from 'react'
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import useActiveSection from '../../hooks/useActiveSection.js'
import { CV_PATH, NAV_IDS, SECTION_IDS } from '../../data/sections.js'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import LangToggle from '../ui/LangToggle.jsx'
import Button from '../ui/Button.jsx'

export default function Navbar() {
  const { t } = useLanguage()
  const active = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  // Con el menú del celular abierto, la tecla Escape lo cierra
  // y devuelve el foco al botón (para quien navega con teclado).
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const linkClass = (id) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      active === id ? 'bg-pink text-night' : 'text-muted hover:text-ink'
    }`

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5">
      <nav
        aria-label={t('nav.label')}
        className="mx-auto max-w-6xl rounded-4xl border border-line bg-bg/75 px-3 py-2 shadow-lg shadow-black/10 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-2">
          {/* Logo: vuelve al inicio */}
          <a href="#home" className="rounded-full px-3 py-2 font-mono font-medium whitespace-nowrap">
            {/* El logo es solo visual; el lector de pantalla dice "Sofía Bazán, Inicio". */}
            <span aria-hidden="true">
              <span className="text-accent">&lt;</span>SB<span className="text-accent"> /&gt;</span>
            </span>
            <span className="sr-only">Sofía Bazán, {t('nav.home')}</span>
          </a>

          {/* Links: desde tablet en adelante */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={linkClass(id)}
                  aria-current={active === id ? 'location' : undefined}
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <LangToggle />
            <ThemeToggle />
            {/* El botón de CV va en un contenedor que se oculta en celulares
                (en celular aparece dentro del menú hamburguesa). */}
            <div className="ml-1 hidden sm:block">
              <Button href={CV_PATH} download variant="outline" size="sm" icon={FiDownload}>
                {t('common.downloadCv')}
              </Button>
            </div>

            {/* Botón hamburguesa: solo en celulares */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className="grid size-10 place-items-center rounded-full hover:bg-pink/15 md:hidden"
            >
              {menuOpen ? <FiX aria-hidden="true" size={20} /> : <FiMenu aria-hidden="true" size={20} />}
            </button>
          </div>
        </div>

        {/* Menú desplegable del celular */}
        {menuOpen && (
          <ul id="mobile-menu" className="mt-2 flex flex-col gap-1 border-t border-line pt-2 pb-1 md:hidden">
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block ${linkClass(id)}`}
                  aria-current={active === id ? 'location' : undefined}
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
            <li className="px-2 pt-2 sm:hidden">
              <Button href={CV_PATH} download variant="outline" size="sm" icon={FiDownload} className="w-full">
                {t('common.downloadCv')}
              </Button>
            </li>
          </ul>
        )}
      </nav>
    </header>
  )
}
