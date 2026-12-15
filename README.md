# Portfolio · Sofía Bazán

Portfolio personal de **Sofía Bazán**, desarrolladora de software de Mendoza, Argentina, enfocada en **análisis de datos** y **testing / QA automation**.

Es un sitio estático de una sola página, con:

- Modo oscuro (por defecto) y modo claro, que recuerdan la elección.
- Versión en español e inglés (botón ES/EN).
- Diseño responsive, pensado primero para celular.
- Navegación con teclado, textos alternativos y buen contraste de colores.
- Animaciones suaves al hacer scroll, que se desactivan si el sistema pide reducir el movimiento.

## Tecnologías

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- JavaScript
- [Tailwind CSS](https://tailwindcss.com/) v4
- [react-icons](https://react-icons.github.io/react-icons/)
- Tipografías Poppins y Fira Code ([Fontsource](https://fontsource.org/))

## Cómo correrlo en local

Requisitos: [Node.js](https://nodejs.org/) 20 o superior.

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo (http://localhost:5173)
npm run dev

# 3. Generar la versión de producción en la carpeta dist/
npm run build

# 4. (Opcional) Ver la versión de producción en local
npm run preview
```

## Estructura de carpetas

```
portfolio/
├─ public/                    Archivos que se sirven tal cual
│  ├─ ilustraciones/          Ilustraciones del hero y de contacto
│  ├─ favicon.svg             Icono de la pestaña
│  ├─ apple-touch-icon.png    Icono para la pantalla de inicio en iPhone
│  ├─ og-image.png            Imagen de vista previa al compartir el link
│  └─ Sofia-Bazan-CV.pdf      CV descargable
├─ src/
│  ├─ data/                   Datos del sitio (proyectos, habilidades, contacto...)
│  ├─ i18n/                   Textos en español (es.js) e inglés (en.js)
│  ├─ context/                Tema oscuro / claro
│  ├─ hooks/                  Lógica reutilizable (sección activa de la navbar)
│  ├─ utils/                  Funciones auxiliares
│  ├─ components/
│  │  ├─ layout/              Navbar, Footer, Section, WaveDivider
│  │  ├─ ui/                  Button, GlassCard, Tag, Reveal, toggles, foto de perfil
│  │  ├─ cards/               Tarjetas de proyectos, habilidades, experiencia, etc.
│  │  └─ doodles/             Detalles dibujados a mano e ilustraciones
│  ├─ sections/               Una sección de la página por archivo
│  ├─ App.jsx                 Arma la página
│  ├─ main.jsx                Punto de entrada
│  └─ index.css               Colores de cada tema, fondos y animaciones
└─ index.html                 Título, descripción y etiquetas para compartir
```

## Cómo editar el contenido

No hace falta tocar los componentes:

| Quiero cambiar…                                  | Archivo                                    |
| ------------------------------------------------ | ------------------------------------------ |
| Proyectos (tecnologías, links)                   | `src/data/projects.js`                     |
| Habilidades                                      | `src/data/skills.js`                       |
| Experiencia y formación                          | `src/data/experience.js`                   |
| Cursos y certificaciones                         | `src/data/certifications.js`               |
| Email y redes                                    | `src/data/contact.js`                      |
| Textos (descripciones, títulos, frases)          | `src/i18n/es.js` y `src/i18n/en.js`        |
| Rutas de la foto, el CV y las ilustraciones      | `src/data/sections.js`                     |
| Colores                                          | `src/index.css` (variables al principio)   |
| Vista previa al compartir el link                | `index.html` y `public/og-image.png`       |

Cada texto nuevo tiene que agregarse en `es.js` y en `en.js` con la misma clave.

## Autora

**Sofía Bazán** · Mendoza, Argentina

- GitHub: [@sofi-bazan](https://github.com/sofi-bazan)
- LinkedIn: [in/sofia-bazan](https://www.linkedin.com/in/sofia-bazan)
- Email: [sofigbazan21@gmail.com](mailto:sofigbazan21@gmail.com)
