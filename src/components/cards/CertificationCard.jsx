import GlassCard from '../ui/GlassCard.jsx'

export default function CertificationCard({ certification }) {
  const { title, issuer, year, icon: Icon } = certification

  return (
    <GlassCard as="li" className="flex h-full gap-4 border-l-4 border-l-pink-soft">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-pink/15 text-accent">
        <Icon aria-hidden="true" size={22} />
      </span>
      <div>
        {/* lang="es": los nombres oficiales quedan en español aun con el sitio en inglés,
            y así los lectores de pantalla los pronuncian bien. */}
        <h3 lang="es" className="leading-snug font-semibold">
          {title}
        </h3>
        <p className="mt-1 text-sm text-muted">{issuer}</p>
        <p className="mt-2 font-mono text-xs text-accent">{year}</p>
      </div>
    </GlassCard>
  )
}
