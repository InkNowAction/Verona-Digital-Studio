import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { trackEvent } from '../../lib/track'

/** A partir de cuántos píxeles de scroll aparece el botón. */
const SHOW_AT = 400

/** Botón flotante "Volver al inicio": aparece al bajar por la página y sube de forma suave. */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AT)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    trackEvent('click_scroll_top')
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t.common.backToTop}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? 0 : -1}
      className={cn(
        // El espacio extra de abajo respeta la barra del navegador en celulares con pantalla completa.
        'fixed right-4 bottom-[calc(1rem_+_env(safe-area-inset-bottom))] z-30 grid size-12 place-items-center rounded-lg border border-line bg-surface text-ink outline-none transition-[opacity,translate,scale,border-color,color,box-shadow] duration-300 ease-out sm:right-6 sm:bottom-[calc(1.5rem_+_env(safe-area-inset-bottom))]',
        'hover:border-ink hover:text-ink hover:focus-visible:ring-2 focus-visible:ring-ink active:scale-95 active:duration-[160ms]',
        visible ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0',
      )}
    >
      <ArrowUp className="size-5" strokeWidth={2.5} aria-hidden="true" />
    </button>
  )
}
