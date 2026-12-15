/**
 * Tarjeta con efecto "glassmorphism": fondo translúcido, desenfoque y borde sutil.
 * `as` permite elegir la etiqueta HTML (por ejemplo "article" o "li").
 */
export default function GlassCard({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag
      className={`rounded-3xl border border-line bg-glass p-6 shadow-xl shadow-pink/5 backdrop-blur-md dark:shadow-black/20 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
