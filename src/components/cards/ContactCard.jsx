import { FiArrowUpRight } from 'react-icons/fi'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { isExternal, isPending } from '../../utils/links.js'

/** Tarjeta grande clickeable para un medio de contacto. Va dentro de una lista (<ul>). */
export default function ContactCard({ link }) {
  const { t } = useLanguage()
  const { icon: Icon, handle: detail } = link
  const pending = isPending(link.href)

  const content = (
    <>
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-pink/15 text-accent transition-colors group-hover:bg-pink group-hover:text-night">
        <Icon aria-hidden="true" size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{link.label}</span>
        <span className="block truncate text-sm text-muted">{pending ? t('common.pendingLink') : detail}</span>
      </span>
      {!pending && (
        <FiArrowUpRight
          aria-hidden="true"
          className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      )}
    </>
  )

  const classes =
    'group flex h-full items-center gap-4 rounded-2xl border border-line bg-glass p-4 backdrop-blur-md transition-colors'

  return (
    <li className="min-w-0">
      {pending ? (
        <div aria-disabled="true" className={`${classes} opacity-50`}>
          {content}
        </div>
      ) : (
        <a
          href={link.href}
          className={`${classes} hover:border-pink/60`}
          {...(isExternal(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
          {isExternal(link.href) && <span className="sr-only"> {t('common.newTab')}</span>}
        </a>
      )}
    </li>
  )
}
