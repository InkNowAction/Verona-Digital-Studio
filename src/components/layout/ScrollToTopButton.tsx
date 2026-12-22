import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { trackEvent } from '../../lib/track'

/** A partir de cuántos píxeles de scroll aparece el botón. */
const SHOW_AT = 400

/** Botón flotante "Volver al inicio": aparece al bajar por la página y sube de forma suave. */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(() => window.scrollY > SHOW_AT)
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
        'fixed right-4 bottom-[calc(1rem_+_env(safe-area-inset-bottom))] z-30 grid size-12 place-items-center rounded-full border border-navy-700 bg-navy-900/90 text-slate-200 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md outline-none transition-[opacity,translate,scale,border-color,color,box-shadow] duration-300 ease-out sm:right-6 sm:bottom-[calc(1.5rem_+_env(safe-area-inset-bottom))]',
        'hover:border-electric-400 hover:text-electric-400 hover:shadow-[0_0_30px_-6px_rgba(0,212,255,0.7)] focus-visible:ring-2 focus-visible:ring-electric-400 active:scale-95 active:duration-[160ms]',
        visible ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0',
      )}
    >
      <ArrowUp className="size-5" strokeWidth={2.5} aria-hidden="true" />
    </button>
  )
}
