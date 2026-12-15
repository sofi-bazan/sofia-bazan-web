import { useLanguage } from '../../i18n/LanguageContext.jsx'

export default function LangToggle() {
  const { lang, t, toggleLang } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLang}
      // La etiqueta está en el otro idioma ("Switch to English"), así que se marca
      // con ese idioma para que el lector de pantalla la pronuncie bien.
      lang={lang === 'es' ? 'en' : 'es'}
      aria-label={t('lang.switch')}
      title={t('lang.switch')}
      className="flex h-10 items-center gap-1 rounded-full px-3 font-mono text-sm transition-colors hover:bg-pink/15"
    >
      {/* El idioma actual se ve resaltado; el otro, apagado. */}
      <span className={lang === 'es' ? 'font-medium text-accent' : 'text-muted'}>ES</span>
      <span aria-hidden="true" className="text-muted">/</span>
      <span className={lang === 'en' ? 'font-medium text-accent' : 'text-muted'}>EN</span>
    </button>
  )
}
