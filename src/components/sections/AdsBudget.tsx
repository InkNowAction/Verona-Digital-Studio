import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { PLANS } from '../../data/planes'
import { useLanguage } from '../../i18n'
import { linkTo } from '../../lib/router'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, SectionHeading } from '../ui/Primitives'
import { SearchExample } from '../visuals/SearchExample'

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

function Row({ name, note, price }: { name: string; note: string; price: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
      <dt className="min-w-0">
        <span className="block text-lg font-bold text-white">{name}</span>
        <span className="block text-[15px] text-slate-400">{note}</span>
      </dt>
      <dd className="text-2xl font-bold tracking-tight text-white tabular-nums">{price}</dd>
    </div>
  )
}

/** Qué se le paga a Google y qué a Verona, por separado. Los precios salen de src/data/planes.ts. */
export function AdsBudget() {
  const { lang, t } = useLanguage()
  const text = t.pages.adsBudget

  return (
    <section
      id="presupuesto"
      aria-labelledby="presupuesto-titulo"
      className="relative -scroll-mt-14 py-20 sm:py-24 lg:py-28"
    >
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <SectionHeading
            id="presupuesto-titulo"
            eyebrow={text.eyebrow}
            title={
              <>
                {text.titleA} <span className="text-gradient">{text.titleB}</span>
              </>
            }
            lead={renderNote(t.plans.noteText)}
          />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-electric-400/40 bg-electric-400/[0.07] px-5 sm:px-7">
            <h3 className="pt-5 text-base font-bold text-electric-300">{text.toGoogle}</h3>
            <dl>
              <Row name={text.budget} note={text.budgetNote} price={text.budgetPrice} />
            </dl>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-navy-800/80 px-5 sm:px-7">
            <h3 className="pt-5 text-base font-bold text-slate-300">{text.toVerona}</h3>
            <dl className="divide-y divide-white/10">
              {PLANS.map((plan) => {
                const item = t.plans.items[plan.id]
                return (
                  <Row
                    key={plan.id}
                    name={item.title}
                    note={item.priceNote}
                    price={plan.price || t.plans.customPrice}
                  />
                )
              })}
            </dl>
          </div>
        </div>
      </div>

      {/* Negocios a los que servimos, con el ejemplo de un anuncio */}
      <div className={`${CONTAINER} mt-14 lg:mt-20`}>
        <div className="grid items-center gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-14 lg:pt-14">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-base font-semibold text-slate-400">{t.plans.nichesLabel}</p>
            <ul
              aria-label={t.plans.nichesLabelAria}
              className="mt-4 grid grid-cols-2 gap-x-6 text-xl font-bold tracking-tight text-white sm:gap-x-10 lg:text-3xl"
            >
              {t.plans.niches.map((niche) => (
                <li key={niche} className="border-t border-white/10 py-3.5 lg:py-5">
                  {niche}
                </li>
              ))}
            </ul>
            <ActionLink href={linkTo('demos', lang)} className="mt-7">
              {text.demosLink}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ActionLink>
          </div>
          <div className="lg:col-span-5">
            <SearchExample />
          </div>
        </div>
      </div>
    </section>
  )
}
