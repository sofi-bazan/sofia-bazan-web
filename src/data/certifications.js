import { FaAws } from 'react-icons/fa'
import { FiAward, FiCode, FiCpu } from 'react-icons/fi'

// Cursos y certificaciones.
// `title` e `issuer` son nombres oficiales: se muestran igual en los dos idiomas
// (así figuran en los certificados), por eso están acá y no en es.js / en.js.
export const CERTIFICATIONS = [
  {
    id: 'formatec',
    title: 'Experto en Arquitectura y Desarrollo de Inteligencia Artificial',
    issuer: 'Programa FormaTEC · Gobierno de Mendoza y Fundación Educativa Santísima Trinidad',
    year: '2026',
    icon: FiAward,
  },
  {
    id: 'aws',
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'AWS Academy',
    year: '2025',
    icon: FaAws,
  },
  {
    id: 'utn',
    title: 'Desarrollo con React JS y Desarrollo Web con JavaScript',
    issuer: 'UTN FRBA',
    year: '2026',
    icon: FiCode,
  },
  {
    id: 'anthropic',
    title: 'Claude Code, Agent Skills, MCP, Subagents e IA en el ciclo de desarrollo',
    issuer: 'Anthropic Academy',
    year: '2026',
    icon: FiCpu,
  },
]
