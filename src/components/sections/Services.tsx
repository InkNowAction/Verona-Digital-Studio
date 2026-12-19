import { ArrowRight, Check } from 'lucide-react'
import { SERVICES, type Service } from '../../data/services'
import { waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon

  return (
    <GlassCard
      data-reveal=""
      style={revealDelay((index % 3) * 90)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-navy-800/80 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:border-electric-400/40 hover:shadow-[0_28px_60px_-28px_rgba(0,212,255,0.5)]"
    >
      <div className="flex items-start justify-between p-6 pb-0 sm:p-7 sm:pb-0">
        <span className="grid size-[52px] place-items-center rounded-xl bg-electric-400/10 text-electric-400 ring-1 ring-electric-400/25 ring-inset shadow-[0_0_28px_-6px_rgba(0,212,255,0.6)] transition-colors duration-300 group-hover:bg-electric-400/15">
          <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span aria-hidden="true" className="text-sm font-bold tracking-[0.2em] text-navy-500">
          0{index + 1}
        </span>
      </div>

      <h3 className="px-6 pt-6 text-xl font-bold tracking-tight text-white sm:px-7">{service.title}</h3>
      <p className="px-6 pt-3 text-[15px] leading-relaxed text-slate-400 sm:px-7">{service.description}</p>

      <ul className="space-y-2.5 px-6 pt-5 text-sm text-slate-300 sm:px-7">
        {service.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-electric-400" strokeWidth={2.5} aria-hidden="true" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto px-6 pb-6 pt-7 sm:px-7 sm:pb-7">
        <ActionLink
          external
          href={waLink(`Hola, me interesa cotizar ${service.quoteLabel} para mi negocio.`)}
          className="w-full"
        >
          <WhatsAppIcon className="size-4 text-whatsapp" />
          Cotizar
          <ArrowRight
            className="size-4 text-slate-500 transition-all duration-300 ease-out group-hover/btn:translate-x-1 group-hover/btn:text-white"
            aria-hidden="true"
          />
        </ActionLink>
      </div>
    </GlassCard>
  )
}

/** Los 6 servicios, en una cuadrícula de 1, 2 o 3 columnas. */
export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-400/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 right-0 size-[460px] translate-x-1/3 translate-y-1/3 rounded-full bg-sky-500/[0.08] blur-[130px]" />
        <div className="absolute left-0 top-1/2 size-[380px] -translate-x-1/2 rounded-full bg-sky-600/[0.07] blur-[130px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="servicios-titulo"
          eyebrow="Servicios"
          title={
            <>
              Todo lo que tu negocio necesita para <span className="text-gradient">crecer en línea</span>
            </>
          }
          lead="Elige tu punto de partida. Cada solución está pensada para que consigas más clientes, ahorres tiempo y te encuentren en Google."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
