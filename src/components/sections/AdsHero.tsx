import { ArrowDown } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { ActionLink } from '../ui/ActionLink'
import { EnglishNotice } from '../ui/EnglishNotice'
import { CONTAINER } from '../ui/Primitives'
import { AdsCalculator } from './AdsCalculator'

/** Entrada de la página de Google Ads: qué se consigue y la cuenta de cuántos clientes cubren los anuncios. */
export function AdsHero() {
  const { t } = useLanguage()
  const text = t.pages.adsHero

  return (
    <section
      aria-labelledby="google-ads-titulo"
      className="relative isolate overflow-hidden border-b border-navy-700/60 pb-12 pt-24 sm:pt-32 lg:pb-16 lg:pt-36"
    >
      <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0 -z-10" />

      <div className={`${CONTAINER} grid items-center gap-x-12 gap-y-6 lg:grid-cols-12`}>
        <div className="flex flex-col lg:col-span-5">
          <EnglishNotice />
          <h1
            id="google-ads-titulo"
            className="text-balance text-[clamp(2rem,8.6vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white lg:text-[clamp(3rem,4.4vw,4rem)]"
          >
            {t.plans.titleA} <span className="text-gradient">{t.plans.titleB}</span> {t.plans.titleC}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-300 max-lg:hidden">{text.lead}</p>

          <div className="mt-7 max-lg:hidden">
            <ActionLink size="lg" href="#planes">
              {text.plansLink}
              <ArrowDown className="size-4" aria-hidden="true" />
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AdsCalculator />
          <div className="mt-6 lg:hidden">
            <p className="text-pretty text-base leading-relaxed text-slate-300">{text.lead}</p>
            <ActionLink href="#planes" className="mt-4 w-full">
              {text.plansLink}
              <ArrowDown className="size-4" aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
