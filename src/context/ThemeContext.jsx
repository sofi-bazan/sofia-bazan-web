import { createContext, useContext, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'theme'
// Color de la barra del navegador en el celular, según el tema.
const BROWSER_BAR_COLOR = { dark: '#0d1117', light: '#fff7fb' }
const ThemeContext = createContext(null)

// Modo oscuro por defecto; si antes elegiste "light", se respeta.
function getInitialTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)
  const isFirstRender = useRef(true)

  // Cada vez que cambia el tema: actualiza <html>, la barra del navegador y lo guarda.
  useEffect(() => {
    const root = document.documentElement

    // Transición suave de colores, pero no al cargar la página.
    if (!isFirstRender.current) {
      root.classList.add('theme-switching')
      setTimeout(() => root.classList.remove('theme-switching'), 350)
    }
    isFirstRender.current = false

    root.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_BAR_COLOR[theme])

    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Si el navegador bloquea localStorage, el tema funciona igual pero no se recuerda.
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme debe usarse dentro de <ThemeProvider>')
  return context
}
