import { ArrowRight, MapPin } from 'lucide-react'
import { SITE, cn, waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER } from '../ui/Primitives'
import { HeroShowcase } from '../visuals/HeroShowcase'

const KEY_SERVICES: readonly string[] = [
  'Webs Informativas',
  'Sitios Empresariales',
  'Catálogos',
  'Tiendas Online',
  'Sistemas de Gestión',
  'Automatizaciones',
]

/** Inicio: título, llamada a la acción y composición visual. */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative isolate overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-24 lg:pt-40"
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
        <div className="lg:col-span-6">
          <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-navy-600/80 bg-navy-800/70 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-slate-200 backdrop-blur">
            <span className="grid size-6 place-items-center rounded-full bg-electric-400/15">
              <MapPin className="size-3.5 text-electric-400" aria-hidden="true" />
            </span>
            Agencia digital · Tampa Bay, Florida
          </p>

          <h1
            id="inicio-titulo"
            className="animate-rise mt-6 text-[clamp(2.75rem,7.4vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-white [animation-delay:80ms] md:text-[clamp(4rem,9.4vw,4.75rem)] lg:text-[clamp(4.5rem,7.4vw,5.25rem)]"
          >
            <span className="block">VERONA</span>
            <span className="text-gradient block pb-[0.06em]">DIGITAL</span>
            <span className="block">STUDIO</span>
          </h1>

          <p className="animate-rise mt-6 text-pretty text-xl font-medium leading-snug text-slate-300 [animation-delay:160ms] sm:text-2xl">
            Creación de Sitios Web <span className="text-electric-400">&amp;</span> Sistemas Digitales
          </p>

          <ul
            aria-label="Servicios principales"
            className="animate-rise mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-medium text-slate-300 [animation-delay:240ms] sm:grid-cols-3 sm:text-[15px]"
          >
            {KEY_SERVICES.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-electric-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="animate-rise mt-8 flex flex-col gap-4 [animation-delay:320ms] sm:flex-row sm:items-center">
            {/* Botón principal: WhatsApp + teléfono */}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 rounded-2xl bg-whatsapp py-3 pl-3 pr-6 text-navy-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_40px_-14px_rgba(37,211,102,0.85)] transition-[transform,background-color,box-shadow] duration-300 ease-out outline-none hover:-translate-y-0.5 hover:bg-whatsapp-400 focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 active:translate-y-0 active:scale-[0.98]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-950/[0.12] transition-transform duration-300 ease-out group-hover:scale-105">
                <WhatsAppIcon className="size-6" />
              </span>
              <span className="flex flex-col text-left leading-tight">
                <span className="text-[13px] font-semibold text-navy-950/75">
                  Llámanos o escríbenos por WhatsApp
                </span>
                <span className="mt-0.5 text-[22px] font-extrabold tracking-tight tabular-nums">
                  {SITE.phoneDisplay}
                </span>
              </span>
            </a>

            <ActionLink href="#portafolio" className="w-full sm:w-auto">
              Ver Proyectos
              <ArrowRight
                className="size-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </ActionLink>
          </div>
        </div>

        {/* Composición visual */}
        <div className="-mx-5 lg:col-span-6 lg:mx-0">
          <HeroShowcase className="animate-rise mx-auto w-full max-w-[600px] [animation-delay:420ms] motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  )
}
