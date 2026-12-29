import type { ReactNode } from 'react'
import { Check, Info } from 'lucide-react'
import { PLANS, type Plan } from '../../data/planes'
import { useLanguage } from '../../i18n'
import { cn, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, Card, SECTION, SectionHeading } from '../ui/Primitives'

/** Pone en resaltado "ads.google.com" dentro de la nota de transparencia. */
function renderNote(text: string): ReactNode {
  const [before, after] = text.split('ads.google.com')
  return (
    <>
      {before}
      <strong className="font-bold text-ink">ads.google.com</strong>
      {after}
    </>
  )
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const { t } = useLanguage()
  const Icon = plan.icon
  const text = t.plans.items[plan.id]

  return (
    <Card
      data-reveal=""
      lift
      style={revealDelay((index % 3) * 110)}
      className={cn(
        // min-w-0: sin esto una etiqueta larga obliga a la columna a crecer y la tarjeta sale de la pantalla.
        'flex h-full min-w-0 flex-col rounded-2xl p-6 sm:p-7',
        plan.recommended ? 'tono-lima order-first lg:order-none' : 'bg-surface',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <Icon className="size-8" strokeWidth={1.75} aria-hidden="true" />
        <span className={cn('text-sm font-semibold', plan.recommended ? 'rounded-md bg-ink px-2.5 py-1 text-page' : 'text-muted')}>
          {text.tag}
        </span>
      </div>

      <h3 className="mt-6 font-display text-[2rem] font-bold leading-none">{text.title}</h3>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-display text-5xl font-extrabold leading-none tabular-nums">{plan.price}</span>
        <span className="text-sm font-semibold text-muted">{text.priceNote}</span>
      </p>

      <p className="mt-3 text-[15px] leading-relaxed text-muted">{text.description}</p>

      <ul className="mt-5 space-y-2.5 text-sm text-ink">
        {text.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check
              className={cn('mt-0.5 size-4 shrink-0', plan.recommended ? 'text-ink' : 'text-ink')}
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <ActionLink
          variant={plan.recommended ? 'whatsapp' : 'secondary'}
          external
          href={waLink(text.message)}
          className="w-full"
        >
          <WhatsAppIcon className={plan.recommended ? 'size-5' : 'size-4'} />
          {text.button}
        </ActionLink>
      </div>
    </Card>
  )
}

/** Planes y Google Ads: la publicidad en Google, explicada en resultados. */
export function Plans() {
  const { t } = useLanguage()

  return (
    <section
      id="planes"
      aria-labelledby="planes-titulo"
      className={SECTION}
    >

      <div className={CONTAINER}>
        <SectionHeading
          id="planes-titulo"
          title={
            <>
              {t.plans.titleA} {t.plans.titleB} {t.plans.titleC}
            </>
          }
          lead={t.plans.lead}
        />

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>

        {/* Nota de transparencia sobre el dinero de los anuncios */}
        <div
          data-reveal="fade"
          className="mt-10 flex max-w-4xl items-start gap-4 border-t border-line pt-8"
        >
          <Info className="mt-0.5 size-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <div className="min-w-0">
            <h3 className="text-base font-bold text-ink">{t.plans.noteTitle}</h3>
            <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-ink">
              {renderNote(t.plans.noteText)}
            </p>
          </div>
        </div>

        {/* Negocios a los que servimos */}
        <div data-reveal="fade" className="mt-8">
          <p className="text-sm font-semibold text-muted">{t.plans.nichesLabel}</p>
          <ul aria-label={t.plans.nichesLabelAria} className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-lg font-semibold">
            {t.plans.niches.map((niche) => (
              <li key={niche}>{niche}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
