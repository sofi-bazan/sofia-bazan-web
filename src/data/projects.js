// Proyectos. El título y la descripción de cada uno están en src/i18n/es.js y en.js,
// dentro de `projects.items.<id>`.
//
// - team: true = grupal, false = individual.
// - repo / demo: URLs. Si un link es LINK_..., el botón se muestra deshabilitado.
//   Con `repo: null` o `demo: null`, ese botón no aparece.
// - aiNote: muestra la nota sobre el uso de IA (`projects.items.<id>.aiNote`).
// - wide: la tarjeta ocupa las dos columnas de la grilla.
// - demoLabel: texto del botón de demo ('demo' o 'site'), en `projects.<demoLabel>`.

export const PROJECTS = [
  {
    id: 'nacar',
    team: false,
    wide: true,
    aiNote: true,
    tech: ['React', 'Node.js', 'Netlify Functions', 'MongoDB Atlas', 'Vitest', 'Playwright'],
    repo: null, // repositorio privado por ahora
    demo: 'https://nacaratelier.netlify.app/',
    demoLabel: 'site',
  },
  {
    id: 'farmastock',
    team: true,
    aiNote: true,
    tech: ['Python', 'Flask', 'MySQL', 'SQLAlchemy', 'JavaScript', 'jQuery', 'Playwright'],
    repo: 'https://github.com/sofi-bazan/FarmaStock',
    demo: null,
  },
  {
    id: 'tallerya',
    team: true,
    tech: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'SQLite'],
    repo: 'https://github.com/sofi-bazan/TallerYa',
    demo: null,
  },
  {
    id: 'secureInventory',
    team: true,
    tech: ['Flask', 'Docker', 'Kubernetes', 'Minikube', 'MongoDB', 'SQL Server', 'Active Directory', 'pfSense'],
    repo: 'https://github.com/sofi-bazan/EGI-EconsistemaInventario',
    demo: null,
  },
  {
    id: 'taskManager',
    team: false,
    tech: ['React', 'React Router', 'Context API', 'Firebase'],
    repo: 'https://github.com/sofi-bazan/final-react-utn',
    demo: null,
  },
]
