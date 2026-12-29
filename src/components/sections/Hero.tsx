import { Phone } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { SITE, TEL_LINK, cn, waLink } from '../../lib/site'
import { LeadForm } from '../LeadForm'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER } from '../ui/Primitives'
import { HeroPhones } from '../visuals/HeroPhones'

/**
 * Inicio: título, llamadas a la acción y composición visual.
 *
 * En celular (pensado para las campañas de Google) lo primero que se ve, sin hacer scroll, es:
 * título → botón de WhatsApp → botón "Llamar ahora" → trabajos de verdad. Después van el formulario
 * corto y la lista de servicios.
 * En escritorio se mantiene el orden original: título → servicios → botones.
 */
export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative isolate overflow-hidden pb-14 pt-[5.5rem] sm:pt-28 lg:pb-24 lg:pt-32"
    >
      <div className={cn(CONTAINER, 'flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-8')}>
        {/* Texto. En celular "contents" deja que los trabajos se coloquen entre los botones y el formulario. */}
        <div className="contents lg:col-span-6 lg:flex lg:flex-col">
          {/* Título: el beneficio para el negocio y la zona; el nombre del estudio va justo debajo */}
          <h1
            id="inicio-titulo"
            className="order-1 text-balance font-display text-[clamp(3rem,14.2vw,4.75rem)] font-extrabold leading-[0.92] lg:text-[clamp(4.75rem,7.4vw,6.75rem)]"
          >
            {t.hero.titleA} <span className="text-mark">{t.hero.titleAccent}</span>
          </h1>

          <p className="animate-rise-sm order-5 mt-8 text-pretty text-base font-semibold leading-snug [animation-delay:100ms] lg:order-3 lg:mt-8 lg:text-lg">
            {t.hero.subtitle}
          </p>

          {/* Enfoque mobile-first, dicho de forma explícita */}
          <p className="animate-rise-sm order-2 mt-4 max-w-[34rem] text-[17px] leading-snug text-muted [animation-delay:180ms] lg:text-lg">
            {t.hero.mobileFirst}
          </p>

          {/* Llamadas a la acción */}
          <div className="animate-rise-sm order-2 mt-5 flex flex-col gap-3 [animation-delay:280ms] sm:mt-7 sm:flex-row sm:items-center sm:gap-4">
            {/* Botón principal: WhatsApp + teléfono */}
            <a
              href={waLink(t.messages.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 rounded-xl bg-action py-3 pl-4 pr-6 text-on-action outline-none transition-[scale,background-color] duration-200 ease-out-strong hover:bg-action-hover focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-page motion-safe:active:scale-[0.98]"
            >
              <WhatsAppIcon className="size-8 shrink-0" />
              <span className="flex flex-col text-left leading-tight">
                <span className="text-xs font-semibold min-[380px]:text-[13px]">
                  {t.hero.whatsapp}
                </span>
                <span className="mt-0.5 text-[22px] font-bold tracking-tight tabular-nums">
                  {SITE.phoneDisplay}
                </span>
              </span>
            </a>

            {/* Desde tablet los dos botones se colocan junto al de WhatsApp. En celular llevan menos
                relleno y letra un punto menor, para que la etiqueta quepa en una sola línea. */}
            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:contents">
              <ActionLink href={TEL_LINK} className="w-full sm:w-auto lg:hidden max-sm:px-4 max-sm:text-sm">
                <Phone className="size-4" aria-hidden="true" />
                {t.hero.callNow}
              </ActionLink>
              <ActionLink href="#portafolio" className="w-full sm:w-auto max-sm:px-4 max-sm:text-sm">
                {t.hero.projects}
              </ActionLink>
            </div>
          </div>

          {/* Formulario corto: solo en celular y tableta */}
          <div className="animate-rise-sm order-4 mt-8 [animation-delay:360ms] lg:hidden">
            <LeadForm />
          </div>

          <ul
            aria-label={t.hero.servicesLabel}
            className="order-6 mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-muted lg:order-4 lg:max-w-[34rem]"
          >
            {t.hero.services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="order-6 mt-3 text-[15px] text-muted lg:order-5">{t.hero.badge}</p>
        </div>

        {/* Composición visual */}
        <div className="order-3 mt-8 min-w-0 lg:order-none lg:col-span-6 lg:mt-0">
          <HeroPhones className="mx-auto w-full max-w-[600px] lg:max-w-none" />
        </div>
      </div>
    </section>
  )
}
