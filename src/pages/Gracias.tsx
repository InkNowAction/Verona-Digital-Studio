import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { ArrowRight, Check, Phone } from 'lucide-react'
import { useLanguage } from '../i18n'
import { LogoLockup } from '../components/icons/Logo'
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon'
import { ActionLink } from '../components/ui/ActionLink'
import { leadWhatsAppLink, type Lead } from '../lib/leads'
import { homeUrl, routeState } from '../lib/router'
import { SITE, TEL_LINK, waLink } from '../lib/site'
import { trackConversion } from '../lib/track'

/**
 * Página de gracias (/gracias/). Se abre después de enviar el formulario corto del inicio.
 * Aquí es donde Google Ads cuenta un cliente nuevo (ver trackConversion en src/lib/track.ts).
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

  // Solo al entrar a la página o cuando cambia la solicitud: cambiar de idioma no debe
  // volver a mandar la conversión a Google.
  useEffect(() => {
    window.scrollTo(0, 0)
    // Los buscadores no deben mostrar esta página en sus resultados.
    const robots = document.querySelector('meta[name="robots"]')
    robots?.setAttribute('content', 'noindex, follow')

    // ── Conversión de Google Ads ──────────────────────────────────────────────
    // Se envía a Google cuando pegues tu ID y tu etiqueta en src/lib/track.ts.
    // El snippet equivalente es:
    //   gtag('event', 'conversion', {
    //     send_to: 'AW-XXXXXXXXXX/ETIQUETA',
    //     value: 1.0,
    //     currency: 'USD',
    //     transaction_id: '<identificador de este envío>',
    //   })
    trackConversion(lead?.id ?? '')

    return () => {
      robots?.setAttribute('content', 'index, follow')
    }
  }, [lead])

  const summary: readonly [string, ReactNode][] = [
    [text.business, lead?.business],
    [text.phone, lead?.phone],
    [text.service, lead?.service],
  ]

  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden px-5 py-6 sm:px-8">
      {/* Fondo decorativo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-fade absolute inset-0" />
        <div className="absolute left-1/2 top-[-16rem] size-[560px] -translate-x-1/2 rounded-full bg-whatsapp/[0.16] blur-[150px]" />
      </div>

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          href={homeUrl()}
          aria-label={t.nav.home}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
        >
          <LogoLockup />
        </a>
      </header>

      <section aria-labelledby="gracias-titulo" className="mx-auto flex w-full max-w-xl flex-1 items-center py-10 sm:py-14">
        <div className="edge relative w-full rounded-3xl border border-navy-600/80 bg-navy-800/80 p-6 text-center backdrop-blur-md sm:p-10">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-whatsapp text-navy-950 shadow-[0_0_44px_-8px_rgba(37,211,102,0.85)]">
            <Check className="size-8" strokeWidth={3} aria-hidden="true" />
          </span>

          <h1
            id="gracias-titulo"
            className="mt-6 text-3xl font-extrabold leading-tight tracking-[-0.025em] text-white sm:text-4xl"
          >
            {firstName ? text.greeting(firstName) : text.genericTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">{text.lead}</p>

          {lead ? (
            <dl className="mt-6 grid gap-2 text-left text-sm">
              {summary.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 rounded-xl border border-navy-700/70 bg-navy-950/50 px-4 py-2.5"
                >
                  <dt className="shrink-0 font-semibold text-slate-400">{label}</dt>
                  <dd className="text-right font-semibold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <p className="mt-7 text-sm font-semibold text-slate-300">{text.prompt}</p>
          <ActionLink
            variant="whatsapp"
            size="lg"
            external
            href={lead ? leadWhatsAppLink(lead, t) : waLink(t.messages.default)}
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
            className="mt-6 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-slate-400 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400"
          >
            {t.common.backHome}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-7xl text-sm text-slate-500">
        © {new Date().getFullYear()} {SITE.name} · {SITE.location}
      </footer>
    </main>
  )
}
