import { useEffect, useRef, useState } from 'react'
import { readConsent, saveConsent, OPEN_CONSENT_EVENT } from '../../lib/consent'
import { pageUrl } from '../../lib/router'
import { cn } from '../../lib/site'
import { loadGoogleTag } from '../../lib/track'
import { useLanguage } from '../../i18n'
import { actionClasses } from '../ui/ActionLink'

/**
 * Aviso de cookies (solo en la página principal).
 * Aparece la primera vez que se visita el sitio. Hasta que el visitante decide, no se
 * carga ningún seguimiento no esencial (ver loadGoogleTag en src/lib/track.ts).
 */
export function CookieConsent() {
  const { t } = useLanguage()
  const text = t.cookieConsent
  const [visible, setVisible] = useState(() => readConsent() === null)
  const [showPreferences, setShowPreferences] = useState(false)
  const [marketing, setMarketing] = useState(() => readConsent()?.marketing ?? false)
  const panel = useRef<HTMLDivElement>(null)

  // El botón "Preferencias de cookies" del pie vuelve a abrir el aviso.
  useEffect(() => {
    const onOpen = () => {
      setMarketing(readConsent()?.marketing ?? false)
      setShowPreferences(true)
      setVisible(true)
    }
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, onOpen)
  }, [])

  // Al aparecer, lleva el foco al aviso para que se pueda usar con teclado o lector de pantalla.
  useEffect(() => {
    if (visible) panel.current?.focus()
  }, [visible])

  const save = (allow: boolean) => {
    const before = readConsent()
    saveConsent(allow)
    setVisible(false)
    setShowPreferences(false)
    if (allow) {
      loadGoogleTag()
    } else if (before?.marketing) {
      // Retira un permiso que ya estaba activo: recarga para apagar el seguimiento de inmediato.
      window.location.reload()
    }
  }

  if (!visible) return null

  return (
    <div
      ref={panel}
      role="dialog"
      aria-labelledby="cookies-titulo"
      tabIndex={-1}
      className="fixed inset-x-3 bottom-[calc(1rem_+_env(safe-area-inset-bottom))] z-[35] mx-auto max-w-2xl rounded-2xl border border-navy-600/80 bg-navy-900/95 p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl outline-none sm:inset-x-auto sm:right-6 sm:w-[26rem]"
    >
      <h2 id="cookies-titulo" className="text-base font-bold text-white">
        {text.title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {text.text}{' '}
        <a
          href={pageUrl('cookies')}
          className="font-semibold text-electric-400 underline underline-offset-4 outline-none hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-electric-400"
        >
          {t.legal.cookies.title}
        </a>
      </p>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => save(false)}
          className={actionClasses('secondary', 'md', 'flex-1')}
        >
          {text.onlyNecessary}
        </button>
        <button
          type="button"
          onClick={() => save(true)}
          className={actionClasses('whatsapp', 'md', 'flex-1')}
        >
          {text.acceptAll}
        </button>
      </div>

      <button
        type="button"
        aria-expanded={showPreferences}
        aria-controls="cookies-preferencias"
        onClick={() => setShowPreferences((value) => !value)}
        className="mt-3 cursor-pointer rounded text-sm font-semibold text-slate-300 underline underline-offset-4 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400"
      >
        {showPreferences ? text.hide : text.choose}
      </button>

      {showPreferences ? (
        <div id="cookies-preferencias" className="mt-4 space-y-4 border-t border-navy-700/70 pt-4">
          <div>
            <p className="text-sm font-bold text-white">{text.essential}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{text.essentialText}</p>
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <p id="cookies-medicion" className="text-sm font-bold text-white">
                {text.marketing}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{text.marketingText}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={marketing}
              aria-labelledby="cookies-medicion"
              onClick={() => setMarketing((value) => !value)}
              className={cn(
                'relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-electric-400',
                marketing ? 'border-electric-400 bg-electric-400' : 'border-navy-500 bg-navy-950',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'inline-block size-5 rounded-full bg-white shadow transition-transform duration-200',
                  marketing ? 'translate-x-6' : 'translate-x-0.5',
                )}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => save(marketing)}
            className={actionClasses('secondary', 'sm', 'w-full')}
          >
            {text.save}
          </button>
        </div>
      ) : null}
    </div>
  )
}
