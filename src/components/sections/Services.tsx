import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { SERVICES, type Service } from '../../data/services'
import { useLanguage } from '../../i18n'
import { cn, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, SECTION, SectionHeading } from '../ui/Primitives'

function ServiceItem({ service, index }: { service: Service; index: number }) {
  const { t } = useLanguage()
  const Icon = service.icon
  const text = t.services.items[service.id]
  const [open, setOpen] = useState(false)
  const panelId = `servicio-${service.id}`

  return (
    <div
      data-reveal=""
      style={revealDelay((index % 3) * 60)}
      className="flex h-full min-w-0 flex-col border-t-2 border-ink pt-5 sm:pt-6"
    >
      <Icon className="size-8 max-sm:hidden" strokeWidth={1.75} aria-hidden="true" />
      <h3 className="text-balance font-display text-[2rem] font-bold leading-none sm:mt-5">{text.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-muted">{text.description}</p>

      {/* En celular los detalles se abren al tocar; desde tableta están siempre a la vista. */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="mt-1 flex min-h-11 cursor-pointer items-center gap-2 self-start text-[15px] font-bold underline decoration-ink/40 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ink sm:hidden"
      >
        {open ? t.services.less : t.services.more}
        <span className="sr-only">: {text.title}</span>
        <ChevronDown
          className={cn('size-4 transition-transform duration-200 ease-out-strong', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <div id={panelId} data-plegado="" className={cn('flex-1 flex-col', open ? 'flex' : 'hidden sm:flex')}>
        <ul className="mt-3 space-y-2 text-[15px] sm:mt-5">
          {text.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5">
              <Check className="mt-1 size-4 shrink-0 text-mark" strokeWidth={2.5} aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 sm:pt-7">
          <ActionLink external href={waLink(text.quoteMessage)}>
            <WhatsAppIcon className="size-4" />
            {t.common.quote}
          </ActionLink>
        </div>
      </div>
    </div>
  )
}

/** Los 6 servicios, en vertical y en 1, 2 o 3 columnas. */
export function Services() {
  const { t } = useLanguage()

  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className={cn('tono-menta', SECTION)}>
      <div className={CONTAINER}>
        <SectionHeading
          id="servicios-titulo"
          title={
            <>
              {t.services.titleA} {t.services.titleB}
            </>
          }
          lead={t.services.lead}
        />

        <div className="mt-10 grid gap-x-8 gap-y-6 sm:mt-12 sm:grid-cols-2 sm:gap-y-14 lg:mt-16 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {SERVICES.map((service, index) => (
            <ServiceItem key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
