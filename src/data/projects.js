// Proyectos. El título y la descripción de cada uno están en src/i18n/es.js y en.js,
// dentro de `projects.items.<id>`.
//
// - team: true = grupal, false = individual.
// - repo / demo: URLs. Si un link es LINK_..., el botón se muestra deshabilitado.
//   Con `demo: null` el botón de Demo no aparece.
// - aiNote: muestra la aclaración de que los tests se escribieron con asistencia de IA.

export const PROJECTS = [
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
