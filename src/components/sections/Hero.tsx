import { ArrowRight, Languages, Phone } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { homeUrl } from '../../lib/router'
import { SITE, TEL_LINK, cn, waLink } from '../../lib/site'
import { LeadForm } from '../LeadForm'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER } from '../ui/Primitives'
import { HeroShowcase } from '../visuals/HeroShowcase'

/**
 * Inicio: título, llamadas a la acción y composición visual.
 *
 * En celular (pensado para las campañas de Google) lo primero que se ve, sin hacer scroll, es:
 * título → botón de WhatsApp → botón "Llamar ahora" → formulario corto.
 * La lista de servicios y la ilustración van después.
 * En escritorio se mantiene el orden original: título → servicios → botones.
 */
export function Hero() {
  const { lang, setLang, t } = useLanguage()

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative isolate overflow-hidden pb-14 pt-[4.5rem] sm:pt-32 lg:pb-24 lg:pt-40"
    >
      {/* Fondo decorativo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-fade absolute inset-0" />
        <div className="absolute -top-56 right-[-12%] size-[620px] rounded-full bg-electric-400/[0.13] blur-[130px]" />
        <div className="absolute left-[-18%] top-[30%] size-[520px] rounded-full bg-sky-500/[0.12] blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-navy-950" />
      </div>

      <div className={cn(CONTAINER, 'grid items-center gap-12 lg:grid-cols-12 lg:gap-8')}>
        {/* Texto */}
        <div className="flex flex-col lg:col-span-6">
          {/* Solo se ve si el navegador no está en español (clase que pone src/i18n/detect.ts) */}
          {lang === 'es' ? (
            <a
              href={homeUrl('en')}
              lang="en"
              onClick={(event) => {
                event.preventDefault()
                setLang('en')
              }}
              className="aviso-idioma mb-1 min-h-11 items-center self-start rounded text-sm font-semibold text-electric-400 underline underline-offset-4 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400"
            >
              Read this page in English
            </a>
          ) : null}

          {/* Etiqueta */}
          <p className="animate-fade inline-flex items-center gap-2.5 rounded-full border border-navy-700 bg-navy-800/70 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-slate-200 backdrop-blur sm:self-start">
            <span className="grid size-6 place-items-center rounded-full bg-electric-400/15">
              <Languages className="size-3.5 text-electric-400" aria-hidden="true" />
            </span>
            {t.hero.badge}
          </p>

          {/* Título: el beneficio para el negocio y la zona; el nombre del estudio va justo debajo */}
          <h1
            id="inicio-titulo"
            className="order-1 mt-5 text-pretty text-[clamp(1.75rem,7.6vw,2.5rem)] font-bold leading-[1.08] tracking-tight text-white sm:mt-6 lg:text-[clamp(2.25rem,3.6vw,2.875rem)] lg:leading-[1.1]"
          >
            {t.hero.titleA} <span className="text-gradient">{t.hero.titleAccent}</span>
          </h1>

          <p className="animate-rise-sm order-2 mt-2.5 bg-linear-to-r from-white to-[#38bdf8] bg-clip-text text-pretty text-lg font-bold leading-snug text-transparent [animation-delay:100ms] sm:mt-4 sm:text-[clamp(1.25rem,1.8vw,1.5rem)]">
            {t.hero.subtitle}
          </p>

          {/* Enfoque en el celular, dicho sin tecnicismos */}
          <p className="animate-rise-sm order-2 mt-2 text-[15px] font-semibold text-slate-300 [animation-delay:180ms]">
            {t.hero.mobileFirst}
          </p>

          {/* Llamadas a la acción */}
          <div className="animate-rise-sm order-3 mt-4 flex flex-col gap-3 [animation-delay:280ms] sm:mt-8 sm:flex-row sm:items-center sm:gap-4 lg:order-4">
            {/* Botón principal: WhatsApp + teléfono */}
            <a
              href={waLink(t.messages.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 rounded-2xl bg-whatsapp py-3 pl-3 pr-6 text-navy-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_40px_-14px_rgba(37,211,102,0.85)] transition-[translate,scale,background-color,box-shadow] duration-200 ease-out-strong active:duration-[160ms] outline-none motion-safe:hover:-translate-y-0.5 hover:bg-whatsapp-400 focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 active:translate-y-0 motion-safe:active:scale-[0.98]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-950/[0.12] transition-transform duration-200 ease-out-strong motion-safe:group-hover:scale-105">
                <WhatsAppIcon className="size-6" />
              </span>
              <span className="flex flex-col text-left leading-tight">
                <span className="text-xs font-semibold text-navy-950/75 min-[380px]:text-[13px]">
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
                <ArrowRight
                  className="size-4 transition-transform duration-200 ease-out-strong motion-safe:group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </ActionLink>
            </div>
          </div>

          {/* Formulario corto: solo en celular y tableta */}
          <div className="animate-rise-sm order-4 mt-3 [animation-delay:360ms] lg:hidden">
            <LeadForm />
          </div>

          <ul
            aria-label={t.hero.servicesLabel}
            className="animate-fade order-5 mt-6 flex flex-wrap gap-2.5 [animation-delay:420ms] lg:[animation-delay:200ms] lg:order-3 lg:max-w-[520px]"
          >
            {t.hero.services.map((item) => (
              <li
                key={item}
                className="whitespace-nowrap rounded-full border border-navy-700 bg-navy-800/70 px-2.5 py-1.5 text-[13px] font-semibold text-slate-200 sm:px-3 sm:text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Composición visual */}
        <div className="-mx-5 min-w-0 lg:col-span-6 lg:mx-0">
          <HeroShowcase className="animate-fade mx-auto w-full max-w-[600px] [animation-delay:200ms] motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  )
}
