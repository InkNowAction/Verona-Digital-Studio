import { ArrowDown } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { EnglishNotice } from '../ui/EnglishNotice'
import { CONTAINER } from '../ui/Primitives'
import { SearchExample } from '../visuals/SearchExample'

/** Entrada de la página de Google Ads: qué se consigue, con el ejemplo de una búsqueda. */
export function AdsHero() {
  const { t } = useLanguage()
  const text = t.pages.adsHero

  return (
    <section
      aria-labelledby="google-ads-titulo"
      className="relative isolate overflow-hidden border-b border-navy-700/60 pb-12 pt-24 sm:pt-32 lg:pb-16 lg:pt-36"
    >
      <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0 -z-10" />

      <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
        <div className="flex flex-col lg:col-span-7">
          <EnglishNotice />
          <h1
            id="google-ads-titulo"
            className="text-pretty text-[clamp(2.25rem,9.6vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white lg:text-[clamp(3.25rem,5vw,4.5rem)]"
          >
            {t.plans.titleA} <span className="text-gradient">{t.plans.titleB}</span> {t.plans.titleC}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-300">{text.lead}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ActionLink variant="whatsapp" size="lg" external href={waLink(text.message)}>
              <WhatsAppIcon className="size-5" />
              {t.nav.quote}
            </ActionLink>
            <ActionLink size="lg" href="#planes">
              {text.plansLink}
              <ArrowDown className="size-4" aria-hidden="true" />
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <SearchExample />
        </div>
      </div>
    </section>
  )
}
