import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { isExternal } from '../../utils/links.js'

// Texto oscuro sobre rosa: buen contraste en los dos temas.
const VARIANTS = {
  primary: 'bg-pink text-night shadow-lg shadow-pink/20',
  outline: 'border-2 border-pink text-accent',
}
const HOVER = {
  primary: 'hover:bg-pink-soft',
  outline: 'hover:bg-pink/10',
}

const SIZES = {
  md: 'px-6 py-3 text-base',
  sm: 'px-4 py-2 text-sm',
}

/**
 * Botón con forma de píldora. Es un <a> porque todos los botones del sitio
 * llevan a algún lado (una sección, el CV o un link externo).
 *
 * - `disabled`: se muestra apagado y no es clickeable (se usa para links pendientes).
 * - `disabledTitle`: texto que aparece al pasar el mouse sobre el botón apagado.
 * - Los links externos (https://...) se abren en otra pestaña automáticamente.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  disabled = false,
  disabledTitle,
  children,
  className = '',
  ...props
}) {
  const { t } = useLanguage()
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 ${VARIANTS[variant]} ${SIZES[size]} ${className}`
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" className="shrink-0" />}
      {children}
    </>
  )

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        title={disabledTitle}
        className={`${classes} cursor-not-allowed opacity-45`}
      >
        {content}
      </span>
    )
  }

  const external = isExternal(href)
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <a href={href} className={`${classes} ${HOVER[variant]}`} {...externalProps} {...props}>
      {content}
      {/* Aviso solo para lectores de pantalla */}
      {external && <span className="sr-only"> {t('common.newTab')}</span>}
    </a>
  )
}
