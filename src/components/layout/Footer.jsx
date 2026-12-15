import { FiArrowUp } from 'react-icons/fi'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { CONTACT_LINKS } from '../../data/contact.js'
import { isExternal, isPending } from '../../utils/links.js'

export default function Footer() {
  const { t } = useLanguage()
  // Solo se muestran las redes que ya tienen link real.
  const links = CONTACT_LINKS.filter((link) => !isPending(link.href))

  return (
    <footer className="bg-bg-alt">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-mono font-medium">
            <span className="text-accent">&lt;</span>Sofía Bazán<span className="text-accent"> /&gt;</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} · {t('footer.madeWith')}
          </p>
        </div>

        <nav aria-label={t('footer.social')}>
          <ul className="flex items-center gap-2">
            {links.map(({ id, label, href, icon: Icon }) => (
              <li key={id}>
                <a
                  href={href}
                  aria-label={isExternal(href) ? `${label} ${t('common.newTab')}` : label}
                  title={label}
                  className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-pink/15 hover:text-accent"
                  {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
            <li>
              <a
                href="#home"
                className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm hover:border-pink hover:text-accent"
              >
                <FiArrowUp aria-hidden="true" />
                {t('footer.backToTop')}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
