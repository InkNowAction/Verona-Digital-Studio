import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { Phone } from 'lucide-react'
import { useLanguage } from '../i18n'
import { LogoLockup } from '../components/icons/Logo'
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon'
import { ActionLink } from '../components/ui/ActionLink'
import { CurrentYear } from '../components/ui/CurrentYear'
import { leadWhatsAppLink, newLeadId, type Lead } from '../lib/leads'
import { homeUrl, routeState } from '../lib/router'
import { SITE, TEL_LINK, waLink } from '../lib/site'
import { trackConversion } from '../lib/track'

/**
 * Página de gracias (/gracias/). Se abre después de enviar el formulario corto del inicio.
 *
 * La solicitud no se guarda en ningún servidor: llega cuando el visitante pulsa "Enviar" en
 * WhatsApp. Aquí se le recuerda ese paso y se le repite el enlace por si WhatsApp no se abrió.
 * La conversión de Google Ads se cuenta al tocar "Enviar por WhatsApp" (ver trackConversion en
 * src/lib/track.ts), y solo una vez por solicitud.
 */
export function Gracias() {
  const { t } = useLanguage()
  const text = t.gracias
  const lead = routeState<{ lead?: Lead }>().lead ?? null
  const firstName = lead?.name.split(/\s+/)[0] ?? ''

  // El título sigue al idioma y se cambia antes de que el navegador vuelva a pintar.
  useLayoutEffect(() => {
    document.title = text.metaTitle
  }, [text.metaTitle])

  // Solo al entrar a la página: cambiar de idioma no debe volver arriba.
  useEffect(() => {
    window.scrollTo(0, 0)
    // Los buscadores no deben mostrar esta página en sus resultados.
    const robots = document.querySelector('meta[name="robots"]')
    robots?.setAttribute('content', 'noindex, follow')

    return () => {
      robots?.setAttribute('content', 'index, follow')
    }
  }, [])

  const summary: readonly [string, ReactNode][] = [
    [text.business, lead?.business],
    [text.phone, lead?.phone],
    [text.service, lead?.service],
  ]

  return (
    <main className="flex min-h-dvh flex-col overflow-hidden px-5 py-6 sm:px-8">

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          href={homeUrl()}
          aria-label={t.nav.home}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <LogoLockup />
        </a>
      </header>

      <section aria-labelledby="gracias-titulo" className="mx-auto flex w-full max-w-xl flex-1 items-center py-10 sm:py-14">
        <div className="w-full">
          {/* WhatsApp, y no una marca de "listo": la solicitud aún tiene que enviarse desde ahí. */}
          <WhatsAppIcon className="size-12 text-mark" />

          <h1
            id="gracias-titulo"
            className="mt-6 text-balance font-display text-[clamp(2.75rem,12vw,4.5rem)] font-extrabold leading-[0.95]"
          >
            {firstName ? text.greeting(firstName) : text.genericTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{text.lead}</p>

          {lead ? (
            <dl className="mt-6 grid gap-2 text-left text-sm">
              {summary.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 rounded-xl border border-line bg-field px-4 py-2.5"
                >
                  <dt className="shrink-0 font-semibold text-muted">{label}</dt>
                  <dd className="text-right font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <p className="mt-7 text-sm font-semibold text-ink">{text.prompt}</p>
          {/* Conversión de Google Ads: aquí, al tocar el botón (trackConversion la cuenta una sola vez). */}
          <ActionLink
            variant="whatsapp"
            size="lg"
            external
            href={lead ? leadWhatsAppLink(lead, t) : waLink(t.messages.default)}
            onClick={() => trackConversion(lead?.id ?? newLeadId())}
            className="mt-3 w-full"
          >
            <WhatsAppIcon className="size-5" />
            {text.confirm}
          </ActionLink>
          <ActionLink href={TEL_LINK} className="mt-3 w-full">
            <Phone className="size-4" aria-hidden="true" />
            {text.call(SITE.phoneDisplay)}
          </ActionLink>

          <a
            href={homeUrl()}
            className="mt-6 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-muted outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-ink"
          >
            {t.common.backHome}
          </a>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-7xl text-sm text-muted">
        © <CurrentYear /> {SITE.name} · {SITE.location}
      </footer>
    </main>
  )
}
