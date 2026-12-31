import { useState } from 'react'
import { Check, ChevronDown, ExternalLink } from 'lucide-react'
import { SERVICE_GROUPS, type ServiceGroup } from '../../data/services'
import { useLanguage } from '../../i18n'
import type { ServiceId } from '../../i18n/parts/servicios'
import { cn, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'

/** Un servicio dentro de su tarjeta: el nombre siempre a la vista y el resto al tocarlo. */
function ServiceRow({ id, isOpen, onToggle }: { id: ServiceId; isOpen: boolean; onToggle: () => void }) {
  const { t } = useLanguage()
  const text = t.services.items[id]

  return (
    <div className="border-t border-white/10">
      <h4>
        <button
          type="button"
          id={`servicio-boton-${id}`}
          aria-expanded={isOpen}
          aria-controls={`servicio-${id}`}
          onClick={onToggle}
          className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left text-base font-bold leading-snug text-white outline-none transition-colors duration-200 hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric-400 sm:px-6"
        >
          {text.title}
          <ChevronDown
            className={cn(
              'size-5 shrink-0 text-electric-400 transition-transform duration-300 ease-out',
              isOpen && 'rotate-180',
            )}
            aria-hidden="true"
          />
        </button>
      </h4>
      <div
        id={`servicio-${id}`}
        role="region"
        aria-labelledby={`servicio-boton-${id}`}
        inert={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 sm:px-6">
            <p className="text-[15px] leading-relaxed text-slate-300">{text.description}</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {text.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-electric-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <ActionLink external href={waLink(text.quoteMessage)} className="mt-4 w-full">
              <WhatsAppIcon className="size-4 text-whatsapp" />
              {t.common.quote}
            </ActionLink>
          </div>
        </div>
      </div>
    </div>
  )
}

function ServiceGroupCard({ group, index }: { group: ServiceGroup; index: number }) {
  const { lang, t } = useLanguage()
  const [open, setOpen] = useState<ServiceId | null>(null)
  const text = t.services.groups[group.id]

  return (
    <GlassCard
      data-reveal=""
      style={revealDelay(index * 90)}
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-navy-800/80"
    >
      <a
        href={group.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric-400"
      >
        {/* El nombre va en una barra encima, como la dirección en un navegador: así no tapa la captura */}
        <span className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 bg-navy-900 px-5 text-sm font-semibold text-slate-200 transition-colors duration-200 group-hover:text-white sm:px-6">
          {text.source}
          <ExternalLink className="size-4 shrink-0 text-electric-400" aria-hidden="true" />
        </span>
        <span className="block aspect-[16/10] overflow-hidden">
          <img
            src={lang === 'en' && group.imageEn ? group.imageEn : group.image}
            alt={text.alt}
            width={720}
            height={450}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: group.position }}
            className="size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
          />
        </span>
      </a>
      <div className="flex-1 px-5 pb-5 pt-5 sm:px-6">
        <h3 className="text-xl font-bold tracking-tight text-white lg:text-2xl">{text.title}</h3>
        <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-slate-300">{text.text}</p>
      </div>
      {group.services.map((id) => (
        <ServiceRow
          key={id}
          id={id}
          isOpen={open === id}
          onToggle={() => setOpen((current) => (current === id ? null : id))}
        />
      ))}
    </GlassCard>
  )
}

/** Los 6 servicios en tres tarjetas verticales, cada una con la captura de una web que se puede abrir. */
export function Services() {
  const { t } = useLanguage()

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="relative isolate -scroll-mt-10 overflow-hidden py-14 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-400/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 right-0 size-[460px] translate-x-1/3 translate-y-1/3 rounded-full bg-sky-500/[0.08] blur-[130px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="servicios-titulo"
          eyebrow={t.services.eyebrow}
          title={
            <>
              {t.services.titleA} <span className="text-gradient">{t.services.titleB}</span>
            </>
          }
          lead={t.services.lead}
        />

        <div className="mt-8 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {SERVICE_GROUPS.map((group, index) => (
            <ServiceGroupCard key={group.id} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
