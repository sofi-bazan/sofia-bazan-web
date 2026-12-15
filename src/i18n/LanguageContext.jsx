import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import es from './es.js'
import en from './en.js'

const STORAGE_KEY = 'lang'
const dictionaries = { es, en }
const LanguageContext = createContext(null)

function getInitialLang() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es'
  } catch {
    return 'es'
  }
}

// Busca una clave con puntos dentro del diccionario: 'nav.about' → es.nav.about
function getValue(dictionary, key) {
  return key.split('.').reduce((value, part) => value?.[part], dictionary)
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang // los lectores de pantalla leen con el idioma correcto
    document.title = dictionaries[lang].meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', dictionaries[lang].meta.description)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Sin localStorage, el idioma funciona igual pero no se recuerda.
    }
  }, [lang])

  // t('nav.about') devuelve el texto en el idioma actual.
  // Si falta una traducción en inglés, muestra la española en vez de romperse.
  const t = useCallback(
    (key) => getValue(dictionaries[lang], key) ?? getValue(es, key) ?? key,
    [lang],
  )

  const toggleLang = () => setLang((l) => (l === 'es' ? 'en' : 'es'))

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return context
}
