import { useEffect, useState } from 'react'

/**
 * Devuelve el id de la sección que el usuario está viendo,
 * para resaltar el enlace activo del menú.
 *
 * "ids" debe ser una constante estable (no un array nuevo en cada render).
 */
export function useScrollSpy(ids: readonly string[]): string {
  const [active, setActive] = useState('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = ''

      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = id
      }

      // Al llegar al final de la página, siempre queda activa la última sección.
      const bottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      if (bottom < 4 && ids.length > 0) current = ids[ids.length - 1]

      setActive(current)
    }

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== 0) window.cancelAnimationFrame(frame)
    }
  }, [ids])

  return active
}
