import { Check } from 'lucide-react'
import { PLANS, type Plan } from '../../data/planes'
import { useLanguage } from '../../i18n'
import { cn, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const { t } = useLanguage()
  const Icon = plan.icon
  const text = t.plans.items[plan.id]

  return (
    <GlassCard
      data-reveal=""
      lift
      accent={plan.recommended}
      style={revealDelay((index % 3) * 110)}
      className={cn(
        // min-w-0: sin esto una etiqueta larga obliga a la columna a crecer y la tarjeta sale de la pantalla.
        'group relative flex h-full min-w-0 flex-col rounded-2xl bg-navy-800/80 p-6 backdrop-blur-md sm:p-7',
        plan.recommended && 'order-first lg:order-none',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'grid size-[52px] place-items-center rounded-xl ring-1 ring-inset',
            plan.recommended
              ? 'bg-electric-400 text-navy-950 ring-electric-300/60 shadow-[0_0_24px_-8px_rgba(0,212,255,0.55)]'
              : 'bg-electric-400/10 text-electric-400 ring-electric-400/25 transition-colors duration-300 group-hover:bg-electric-400/15',
          )}
        >
          <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span
          className={cn(
            'rounded-full border px-3 py-1 text-xs font-bold',
            plan.recommended
              ? 'border-electric-400/60 bg-electric-400/15 text-electric-300'
              : 'border-navy-600 bg-navy-950/60 text-slate-300',
          )}
        >
          {text.tag}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">{text.title}</h3>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-3xl font-bold tracking-tight text-white tabular-nums">{plan.price || t.plans.customPrice}</span>
        <span className="text-sm font-semibold text-slate-400">{text.priceNote}</span>
      </p>

      <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{text.description}</p>

      <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
        {text.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check
              className={cn('mt-0.5 size-4 shrink-0', plan.recommended ? 'text-electric-300' : 'text-electric-400')}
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
          {/* El destacado va sin icono: su etiqueta ocupa dos líneas y el icono quedaba lejos del texto. */}
          {plan.recommended ? null : <WhatsAppIcon className="size-4 text-whatsapp" />}
          {text.button}
        </ActionLink>
      </div>
    </GlassCard>
  )
}

/** Los planes de Google Ads, con lo que incluye cada uno. */
export function Plans() {
  const { t } = useLanguage()

  return (
    <section
      id="planes"
      aria-labelledby="planes-titulo"
      className="relative isolate -scroll-mt-14 overflow-hidden border-b border-navy-700/60 bg-navy-900/40 py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-10%] size-[520px] rounded-full bg-electric-400/[0.08] blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-8%] size-[520px] rounded-full bg-sky-500/[0.09] blur-[150px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="planes-titulo"
          eyebrow={t.plans.eyebrow}
          title={
            <>
              {t.pages.adsPlans.titleA} <span className="text-gradient">{t.pages.adsPlans.titleB}</span>
            </>
          }
          lead={t.pages.adsPlans.lead}
        />

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>

      </div>
    </section>
  )
}
