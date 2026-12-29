import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { readConsent, saveConsent, OPEN_CONSENT_EVENT } from '../../lib/consent'
import { pageUrl } from '../../lib/router'
import { cn } from '../../lib/site'
import { loadGoogleTag } from '../../lib/track'
import { useLanguage } from '../../i18n'
import { actionClasses } from '../ui/ActionLink'

// Botones de la barra: más compactos que los del sitio para que el aviso quepa en una línea en celular.
const BAR_BUTTON =
  'inline-flex min-h-9 shrink-0 cursor-pointer items-center justify-center rounded-lg px-3 py-1.5 text-[13px] font-semibold leading-snug outline-none transition-colors duration-200 select-none focus-visible:ring-2 focus-visible:ring-ink sm:min-h-10 sm:px-4 sm:text-sm'
const BAR_SECONDARY = cn(
  BAR_BUTTON,
  'border border-line bg-transparent text-ink hover:border-line hover:bg-transparent',
)
const BAR_ACCEPT = cn(BAR_BUTTON, 'bg-ink text-page hover:opacity-90')

/**
 * Aviso de cookies (solo en la página principal).
 *
 * Es una barra fija de una línea al pie de la pantalla, para no tapar el formulario de la portada
 * en el celular. Aparece la primera vez que se visita el sitio y, hasta que el visitante decide,
 * no se carga ningún seguimiento no esencial (ver loadGoogleTag en src/lib/track.ts).
 * En tablet y escritorio la barra trae el aviso completo y el botón "Preferencias"; en celular,
 * tocar el aviso abre esas mismas preferencias.
 */
export function CookieConsent() {
  const { t } = useLanguage()
  const text = t.cookieConsent
  const [visible, setVisible] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const panel = useRef<HTMLDivElement>(null)

  // La decisión guardada se lee ya en el navegador: el HTML compilado no trae el aviso.
  useEffect(() => {
    const saved = readConsent()
    setMarketing(saved?.marketing ?? false)
    setVisible(saved === null)
  }, [])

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

  const togglePreferences = () => setShowPreferences((value) => !value)

  if (!visible) return null

  return (
    <div
      ref={panel}
      role="dialog"
      aria-labelledby="cookies-titulo"
      aria-describedby="cookies-texto"
      tabIndex={-1}
      className="fixed inset-x-0 bottom-0 z-[35] border-t border-line bg-page pb-[env(safe-area-inset-bottom)] outline-none"
    >
      <h2 id="cookies-titulo" className="sr-only">
        {text.title}
      </h2>

      {showPreferences ? (
        <div id="cookies-preferencias" className="mx-auto w-full max-w-7xl border-b border-line px-3 py-4 sm:px-8">
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            {text.text}{' '}
            <a
              href={pageUrl('cookies')}
              className="font-semibold text-ink underline underline-offset-4 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-ink"
            >
              {t.legal.cookies.title}
            </a>
          </p>

          <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-bold text-ink">{text.essential}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{text.essentialText}</p>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p id="cookies-medicion" className="text-sm font-bold text-ink">
                  {text.marketing}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{text.marketingText}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={marketing}
                aria-labelledby="cookies-medicion"
                onClick={() => setMarketing((value) => !value)}
                className={cn(
                  'relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ink',
                  marketing ? 'border-ink bg-ink' : 'border-line bg-page',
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
          </div>

          <button type="button" onClick={() => save(marketing)} className={actionClasses('secondary', 'sm', 'mt-4')}>
            {text.save}
          </button>
        </div>
      ) : null}

      {/* La barra: una línea. En celular el aviso es corto y al tocarlo abre las preferencias. */}
      <div className="mx-auto flex w-full max-w-7xl items-center gap-2 px-3 py-2 sm:gap-3 sm:px-8 sm:py-2.5">
        <button
          type="button"
          aria-expanded={showPreferences}
          aria-controls="cookies-preferencias"
          onClick={togglePreferences}
          className="min-w-0 flex-1 cursor-pointer rounded text-left text-[13px] leading-snug text-ink underline decoration-current underline-offset-4 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-ink sm:hidden"
        >
          {text.barText}
          <span className="sr-only"> {text.detailsLabel}</span>
        </button>
        <p id="cookies-texto" className="hidden min-w-0 flex-1 text-sm leading-snug text-ink sm:block">
          {text.barTextLong}
        </p>

        <button type="button" onClick={() => save(false)} className={BAR_SECONDARY}>
          <span className="sm:hidden">{text.onlyNecessaryShort}</span>
          <span className="hidden sm:inline">{text.onlyNecessary}</span>
        </button>
        <button type="button" onClick={() => save(true)} className={BAR_ACCEPT}>
          <span className="sm:hidden">{text.acceptShort}</span>
          <span className="hidden sm:inline">{text.acceptAll}</span>
        </button>
        <button
          type="button"
          aria-expanded={showPreferences}
          aria-controls="cookies-preferencias"
          onClick={togglePreferences}
          className="hidden shrink-0 cursor-pointer items-center gap-1.5 rounded-full py-2 pl-2 pr-1 text-sm font-semibold text-ink outline-none transition-colors duration-200 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink sm:inline-flex"
        >
          {showPreferences ? text.hide : text.preferences}
          {showPreferences ? (
            <ChevronDown className="size-4" aria-hidden="true" />
          ) : (
            <ChevronUp className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}
