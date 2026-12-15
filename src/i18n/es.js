// Textos del sitio en español.
// Cada clave tiene que existir también en en.js (con la misma estructura).
const es = {
  // Título de la pestaña y descripción para buscadores
  meta: {
    title: 'Sofía Bazán · Desarrolladora de Software',
    description:
      'Portfolio de Sofía Bazán, desarrolladora de software de Mendoza, Argentina, enfocada en análisis de datos y testing / QA automation.',
  },

  skipLink: 'Saltar al contenido',

  nav: {
    label: 'Navegación principal',
    home: 'Inicio',
    about: 'Sobre mí',
    projects: 'Proyectos',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },

  theme: {
    toLight: 'Cambiar a modo claro',
    toDark: 'Cambiar a modo oscuro',
  },

  lang: {
    switch: 'Switch to English',
  },

  common: {
    downloadCv: 'Descargar CV',
    pendingLink: 'Link pendiente',
    newTab: '(se abre en otra pestaña)',
  },

  hero: {
    greeting: '¡Hola!',
    iam: 'Soy',
    role: 'Desarrolladora de Software · Datos y QA',
    tagline:
      'Me enfoco en el análisis de datos y en el testing / QA automation. Busco mi primera experiencia como Data Analyst o QA Trainee / Junior.',
    ctaProjects: 'Ver proyectos',
    statsLabel: 'Datos rápidos',
    stats: {
      projects: 'proyectos',
      english: 'Inglés',
      remoteValue: 'Remoto',
      remoteLabel: 'Disponible',
    },
  },

  about: {
    eyebrow: '¿Quién soy?',
    title: 'Sobre mí',
    photoAlt: 'Foto de Sofía Bazán',
    p1: 'Soy desarrolladora de software de Mendoza, Argentina. Estudié la Tecnicatura Universitaria en Desarrollo de Software en el ITU – UNCuyo: tengo todas las materias aprobadas y solo me falta la práctica profesional.',
    p2: 'Me interesan el análisis de datos y el testing / QA automation. Ahora estoy aprendiendo SQL avanzado, Python para datos (pandas) y pytest.',
    info: {
      location: 'Ubicación',
      locationValue: 'Mendoza, Argentina',
      email: 'Email',
      languages: 'Idiomas',
      languagesValue: 'Español (nativo) · Inglés (B2)',
      availability: 'Disponibilidad',
      availabilityValue: 'Trabajo remoto',
    },
  },

  skills: {
    eyebrow: 'Lo que uso',
    title: 'Habilidades',
    groups: {
      main: 'Principales',
      extra: 'Extras',
      learning: 'Aprendiendo ahora',
    },
    inProgress: 'en progreso',
    items: {
      advancedSql: 'SQL avanzado',
      pandas: 'Python para datos (pandas)',
    },
  },

  projects: {
    eyebrow: 'Lo que hicimos',
    title: 'Proyectos',
    team: 'Grupal',
    solo: 'Individual',
    repo: 'Repositorio',
    demo: 'Demo',
    techLabel: 'Tecnologías',
    aiNote: 'La suite de tests con Playwright se escribió con asistencia de IA.',
    items: {
      farmastock: {
        title: 'FarmaStock',
        description:
          'Proyecto integrador de la materia Metodología y Testing (ITU – UNCuyo). Desarrollamos un sistema web de gestión de stock para farmacias, con alertas de vencimiento y de stock mínimo, valor total del inventario e integración con la API pública de OpenFDA. Incluye una suite de tests automatizados con Playwright (UI, API, mocking y regresión).',
      },
      tallerya: {
        title: 'TallerYa',
        description:
          'Desarrollamos una app Android tipo marketplace de autopartes, con arquitectura MVVM.',
      },
      secureInventory: {
        title: 'Secure Inventory Ecosystem',
        description:
          'Proyecto integrador de la materia EGI: un sistema para inventariar las computadoras de los laboratorios de informática del ITU, con autenticación centralizada. Desarrollamos un backend en Flask desplegado en Kubernetes (Minikube) con Docker, en un entorno con MongoDB, SQL Server, Active Directory y pfSense.',
      },
      taskManager: {
        title: 'Gestor de tareas en React',
        description:
          'Proyecto final individual del curso de React de UTN FRBA: una aplicación para gestionar tareas hecha con React, React Router, Context API y Firebase.',
      },
    },
  },

  experience: {
    eyebrow: 'Mi recorrido',
    title: 'Experiencia y formación',
    types: {
      work: 'Trabajo',
      education: 'Formación',
    },
    items: {
      consultancy: {
        period: 'feb. 2025 – jul. 2026',
        title: 'Asistente de consultoría (remoto)',
        org: 'Consultora',
        description:
          'Gestión de información y soporte digital con Excel, Google Drive, Canva, Genially e IA generativa.',
      },
      itu: {
        period: '2023 – 2026',
        title: 'Tecnicatura Universitaria en Desarrollo de Software',
        org: 'ITU – UNCuyo',
        description: 'Todas las materias aprobadas. Solo me falta la práctica profesional.',
      },
    },
  },

  certifications: {
    eyebrow: 'Lo que estudié',
    title: 'Cursos y certificaciones',
    // Los nombres de los cursos están en src/data/certifications.js (no se traducen).
  },

  contact: {
    eyebrow: 'Hablemos',
    title: 'Contacto',
    text: '¿Tenés una propuesta o querés charlar? Escribime por el medio que prefieras.',
    bubble: '¡Escribime!',
  },

  footer: {
    madeWith: 'Hecho con React y Tailwind CSS',
    backToTop: 'Volver arriba',
    social: 'Redes',
  },
}

export default es
