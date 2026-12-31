import { ArrowDown, Phone } from 'lucide-react'
import { PACKAGES } from '../../data/paquetes'
import { useLanguage } from '../../i18n'
import { TEL_LINK, cn, waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { EnglishNotice } from '../ui/EnglishNotice'
import { CONTAINER } from '../ui/Primitives'

/** Entrada de la página Páginas web: el precio por delante y un salto directo a cada paquete. */
export function WebHero() {
  const { t } = useLanguage()
  const text = t.pages.webHero

  return (
    <section
      aria-labelledby="paginas-web-titulo"
      className="relative isolate overflow-hidden border-b border-navy-700/60 pb-12 pt-24 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-40"
    >
      <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0 -z-10" />

      <div className={cn(CONTAINER, 'grid items-center gap-10 lg:grid-cols-12 lg:gap-14')}>
        <div className="flex flex-col lg:col-span-7">
          <EnglishNotice />
          <h1
            id="paginas-web-titulo"
            className="text-pretty text-[clamp(2rem,8.4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white lg:text-[clamp(3rem,4.6vw,4rem)]"
          >
            {text.titleA} <span className="text-gradient">{text.titleB(PACKAGES[0].price)}</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-300">{t.hero.mobileFirst}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ActionLink variant="whatsapp" size="lg" external href={waLink(t.messages.default)}>
              <WhatsAppIcon className="size-5" />
              {t.nav.quote}
            </ActionLink>
            <ActionLink size="lg" href={TEL_LINK}>
              <Phone className="size-4" aria-hidden="true" />
              {t.nav.call}
            </ActionLink>
          </div>
        </div>

        <nav aria-label={text.pricesLabel} className="lg:col-span-5">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {PACKAGES.map((pkg) => {
              const item = t.packages.items[pkg.id]
              return (
                <li key={pkg.id}>
                  <a
                    href={`#paquete-${pkg.id}`}
                    className="group flex items-center justify-between gap-4 rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-electric-400 lg:py-5"
                  >
                    <span className="min-w-0">
                      <span className="block text-lg font-bold text-white transition-colors duration-200 group-hover:text-electric-300">
                        {item.name}
                      </span>
                      <span className="block text-sm text-slate-400">{item.subtitle}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 text-2xl font-bold tracking-tight text-white tabular-nums">
                      {pkg.price || item.priceFallback}
                      <ArrowDown className="size-4 text-electric-400" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </section>
  )
}
