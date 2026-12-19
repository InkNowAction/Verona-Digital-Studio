import { useEffect } from 'react'

/**
 * Activa la aparición suave de todos los elementos con el atributo "data-reveal"
 * cuando entran en pantalla. Solo se ejecuta una vez por elemento.
 */
export function useRevealOnScroll(): void {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (elements.length === 0) return

    const showAll = () => elements.forEach((element) => element.classList.add('is-in'))

    if (!('IntersectionObserver' in window)) {
      showAll()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}
