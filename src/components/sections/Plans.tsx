import type { ReactNode } from 'react'
import { Check, Info } from 'lucide-react'
import { PLANS, type Plan } from '../../data/planes'
import { useLanguage } from '../../i18n'
import { cn, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'

/** Pone en resaltado "ads.google.com" dentro de la nota de transparencia. */
function renderNote(text: string): ReactNode {
  const [before, after] = text.split('ads.google.com')
  return (
    <>
      {before}
      <strong className="font-bold text-white">ads.google.com</strong>
      {after}
    </>
  )
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const { t } = useLanguage()
  const Icon = plan.icon
  const text = t.plans.items[plan.id]

  return (
    <GlassCard
      data-reveal=""
      style={revealDelay((index % 3) * 110)}
      className={cn(
        // min-w-0: sin esto una etiqueta larga obliga a la columna a crecer y la tarjeta sale de la pantalla.
        'group relative flex h-full min-w-0 flex-col rounded-2xl bg-navy-800/80 p-6 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 sm:p-7',
        plan.recommended
          ? 'order-first border-electric-400/60 shadow-[0_0_70px_-28px_rgba(0,212,255,0.8)] hover:border-electric-400 lg:order-none'
          : 'hover:border-electric-400/40 hover:shadow-[0_28px_60px_-28px_rgba(0,212,255,0.5)]',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'grid size-[52px] place-items-center rounded-xl ring-1 ring-inset',
            plan.recommended
              ? 'bg-electric-400 text-navy-950 ring-electric-300/60 shadow-[0_0_32px_-6px_rgba(0,212,255,0.8)]'
              : 'bg-electric-400/10 text-electric-400 ring-electric-400/25 shadow-[0_0_28px_-6px_rgba(0,212,255,0.6)] transition-colors duration-300 group-hover:bg-electric-400/15',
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
        <span className="text-3xl font-extrabold tracking-tight text-white">{plan.price}</span>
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
          <WhatsAppIcon className={plan.recommended ? 'size-5' : 'size-4 text-whatsapp'} />
          {text.button}
        </ActionLink>
      </div>
    </GlassCard>
  )
}

/** Planes y Google Ads: la publicidad en Google, explicada en resultados. */
export function Plans() {
  const { t } = useLanguage()

  return (
    <section
      id="planes"
      aria-labelledby="planes-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-navy-700/60 bg-navy-900/40 py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-10%] size-[520px] rounded-full bg-electric-400/[0.08] blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-8%] size-[520px] rounded-full bg-sky-500/[0.09] blur-[150px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="planes-titulo"
          eyebrow={t.plans.eyebrow}
          align="center"
          title={
            <>
              {t.plans.titleA} <span className="text-gradient">{t.plans.titleB}</span> {t.plans.titleC}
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
          className="mt-8 flex flex-col gap-4 rounded-2xl border border-electric-400/30 bg-electric-400/[0.07] p-5 sm:flex-row sm:items-start sm:p-6 lg:mt-10"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric-400/15 text-electric-300 ring-1 ring-electric-400/30 ring-inset">
            <Info className="size-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-white">{t.plans.noteTitle}</h3>
            <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-slate-300">
              {renderNote(t.plans.noteText)}
            </p>
          </div>
        </div>

        {/* Negocios a los que servimos */}
        <div data-reveal="fade" className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-sm font-semibold text-slate-400">{t.plans.nichesLabel}</p>
          <ul aria-label={t.plans.nichesLabelAria} className="flex flex-wrap justify-center gap-2.5">
            {t.plans.niches.map((niche) => (
              <li
                key={niche}
                className="rounded-full border border-navy-600 bg-navy-800/70 px-4 py-2 text-sm font-semibold text-slate-200"
              >
                {niche}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
