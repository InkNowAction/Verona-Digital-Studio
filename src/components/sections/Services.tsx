import { Check } from 'lucide-react'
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

  return (
    <div
      data-reveal=""
      style={revealDelay((index % 3) * 60)}
      className="flex h-full min-w-0 flex-col border-t-2 border-ink pt-6"
    >
      <Icon className="size-8" strokeWidth={1.75} aria-hidden="true" />
      <h3 className="mt-5 font-display text-[2rem] font-bold leading-none">{text.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-muted">{text.description}</p>

      <ul className="mt-5 space-y-2 text-[15px]">
        {text.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2.5">
            <Check className="mt-1 size-4 shrink-0 text-mark" strokeWidth={2.5} aria-hidden="true" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <ActionLink external href={waLink(text.quoteMessage)}>
          <WhatsAppIcon className="size-4" />
          {t.common.quote}
        </ActionLink>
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

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {SERVICES.map((service, index) => (
            <ServiceItem key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
