// Etiqueta chica para tecnologías. Va dentro de una lista (<ul>).
export default function Tag({ children }) {
  return (
    <li className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-muted">
      {children}
    </li>
  )
}
