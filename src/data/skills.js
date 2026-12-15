import { FaDatabase, FaTheaterMasks } from 'react-icons/fa'
import {
  SiCss,
  SiDart,
  SiDocker,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiPandas,
  SiPostman,
  SiPytest,
  SiPython,
  SiReact,
  SiSqlite,
} from 'react-icons/si'

// Habilidades agrupadas. Cada una tiene:
// - name: el nombre (igual en los dos idiomas), o
// - key: si el nombre cambia según el idioma, el texto está en `skills.items.<key>` de es.js / en.js.
// - icon: cualquier icono de https://react-icons.github.io/react-icons
export const SKILL_GROUPS = [
  {
    id: 'main',
    items: [
      { name: 'Python', icon: SiPython },
      { name: 'SQL', icon: FaDatabase },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'React', icon: SiReact },
      { name: 'Flask', icon: SiFlask },
      { name: 'MySQL', icon: SiMysql },
      { name: 'SQLite', icon: SiSqlite },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Playwright', icon: FaTheaterMasks },
      { name: 'Postman', icon: SiPostman },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
    ],
  },
  {
    id: 'extra',
    items: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Dart', icon: SiDart },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'Docker', icon: SiDocker },
      { name: 'Kubernetes', icon: SiKubernetes },
    ],
  },
  {
    id: 'learning',
    items: [
      { key: 'advancedSql', icon: FaDatabase },
      { key: 'pandas', icon: SiPandas },
      { name: 'pytest', icon: SiPytest },
    ],
  },
]
