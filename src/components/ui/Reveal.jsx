import { useEffect, useRef, useState } from 'react'

/**
 * Hace aparecer su contenido (sube un poco y se vuelve visible) la primera vez
 * que entra en pantalla. La animación está en index.css (clases .reveal).
 *
 * - `delay`: milisegundos de espera, para que varios elementos aparezcan en cascada.
 * - `as`: etiqueta HTML a usar (por defecto un <div>).
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect() // solo se anima una vez
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}
