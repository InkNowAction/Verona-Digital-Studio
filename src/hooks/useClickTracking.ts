import { useEffect } from 'react'
import { trackEvent } from '../lib/track'

/** Nombre corto del enlace, para saber de qué botón vino el clic. */
function linkLabel(anchor: HTMLAnchorElement): string {
  return (anchor.getAttribute('aria-label') || anchor.textContent || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)
}

/**
 * Registra en todo el sitio cada clic en un enlace de WhatsApp o de llamada.
 * Funciona solo: cualquier botón "Llamar" (tel:) o "WhatsApp" (wa.me) queda medido,
 * tanto en la página principal como en la página de gracias.
 */
export function useClickTracking(): void {
  useEffect(() => {
    const onClick = (event: Event) => {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]')
      if (!anchor) return

      const href = anchor.getAttribute('href') ?? ''
      // Un enlace puede indicar de dónde viene el clic con data-track-origin
      // (por ejemplo, las filas de Add-ons).
      const origin = anchor.dataset.trackOrigin

      if (href.startsWith('https://wa.me/')) {
        trackEvent('click_whatsapp', { link_text: linkLabel(anchor), ...(origin ? { origin } : {}) })
      } else if (href.startsWith('tel:')) {
        trackEvent('click_call', { link_text: linkLabel(anchor) })
      }
    }

    // "capture": se ejecuta antes de que el enlace abra WhatsApp o la app del teléfono.
    document.addEventListener('click', onClick, true)
    document.addEventListener('auxclick', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('auxclick', onClick, true)
    }
  }, [])
}
