import GlassCard from '../ui/GlassCard.jsx'

// Tarjetita del hero con un dato real (ej: "4 proyectos").
export default function StatCard({ icon: Icon, value, label, className = '' }) {
  return (
    <GlassCard
      as="li"
      className={`flex flex-col items-center gap-2 p-4 text-center sm:flex-row sm:gap-3 sm:text-left ${className}`}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pink/15 text-accent">
        <Icon aria-hidden="true" size={20} />
      </span>
      <span className="flex flex-col">
        <span className="text-lg font-bold leading-tight sm:text-xl">{value}</span>
        <span className="text-sm text-muted">{label}</span>
      </span>
    </GlassCard>
  )
}
