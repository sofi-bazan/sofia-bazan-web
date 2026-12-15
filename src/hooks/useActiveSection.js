import { useEffect, useState } from 'react'

/**
 * Devuelve el id de la sección que está en el centro de la pantalla.
 * La navbar lo usa para resaltar el link activo.
 */
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      // Solo cuenta como "visible" la franja central de la pantalla.
      { rootMargin: '-45% 0px -50% 0px' },
    )

    ids.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [ids])

  return active
}
