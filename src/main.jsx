import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Tipografías (se sirven desde el propio sitio, sin Google Fonts).
// Solo el alfabeto latino (incluye á, é, ñ, ¡, ¿), para que el sitio pese menos.
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource/fira-code/latin-400.css'
import '@fontsource/fira-code/latin-500.css'

import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'

// Los "providers" envuelven la app para que cualquier componente
// pueda leer el tema y el idioma actuales.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
