import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import { useLanguage } from '../i18n'
import { LogoLockup } from '../components/icons/Logo'
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon'
import { ActionLink } from '../components/ui/ActionLink'
import { CurrentYear } from '../components/ui/CurrentYear'
import { leadWhatsAppLink, newLeadId, savesLeads, type Lead } from '../lib/leads'
import { homeUrl, routeState } from '../lib/router'
import { SITE, TEL_LINK, waLink } from '../lib/site'
import { trackConversion } from '../lib/track'

/**
 * Página de gracias (/gracias/). Se abre después de enviar el formulario corto del inicio.
 *
 * La solicitud ya se envió a tu hoja de Google al pulsar el formulario (ver saveLead en
 * src/lib/leads.ts). Aquí se le pide al visitante que también envíe el mensaje por WhatsApp y se le
 * repite el enlace por si WhatsApp no se abrió. Sin hoja de solicitudes, la conversión de Google Ads se
 * cuenta al tocar "Enviar por WhatsApp", y solo una vez por solicitud.
 */
export function Gracias() {
  const { lang, t } = useLanguage()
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
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden px-5 py-6 sm:px-8">
      {/* Fondo decorativo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-fade absolute inset-0" />
        <div className="absolute left-1/2 top-[-16rem] size-[560px] -translate-x-1/2 rounded-full bg-whatsapp/[0.16] blur-[150px]" />
      </div>

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          href={homeUrl(lang)}
          aria-label={t.nav.home}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
        >
          <LogoLockup />
        </a>
      </header>

      <section aria-labelledby="gracias-titulo" className="mx-auto flex w-full max-w-xl flex-1 items-center py-10 sm:py-14">
        <div className="edge relative w-full rounded-3xl border border-navy-600/80 bg-navy-800/80 p-6 text-center backdrop-blur-md sm:p-10">
          {/* WhatsApp, y no una marca de "listo": la solicitud aún tiene que enviarse desde ahí. */}
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-whatsapp text-navy-950 shadow-[0_0_44px_-8px_rgba(37,211,102,0.85)]">
            <WhatsAppIcon className="size-8" />
          </span>

          <h1
            id="gracias-titulo"
            className="mt-6 text-3xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-4xl"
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
          {/* Sin hoja de solicitudes, la conversión se cuenta aquí, al tocar el botón (una sola vez). */}
          <ActionLink
            variant="whatsapp"
            size="lg"
            external
            href={lead ? leadWhatsAppLink(lead, t) : waLink(t.messages.default)}
            onClick={savesLeads() ? undefined : () => trackConversion(lead?.id ?? newLeadId())}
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
            href={homeUrl(lang)}
            className="mt-6 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-slate-400 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400"
          >
            {t.common.backHome}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-7xl text-sm text-slate-400">
        © <CurrentYear /> {SITE.name} · {SITE.location}
      </footer>
    </main>
  )
}
