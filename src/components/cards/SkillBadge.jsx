// Una habilidad con su icono. Va dentro de una lista (<ul>).
export default function SkillBadge({ icon: Icon, name }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3.5 py-2 text-sm font-medium transition-colors hover:border-pink/60">
      {Icon && <Icon aria-hidden="true" className="shrink-0 text-accent" size={16} />}
      {name}
    </li>
  )
}
