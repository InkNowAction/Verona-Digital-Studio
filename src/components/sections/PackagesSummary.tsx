import { ArrowRight } from 'lucide-react'
import { PACKAGES } from '../../data/paquetes'
import { useLanguage } from '../../i18n'
import { linkTo } from '../../lib/router'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, SectionHeading } from '../ui/Primitives'

/** Portada: los paquetes con su precio, en una lista corta. El detalle está en la página de Páginas web. */
export function PackagesSummary() {
  const { lang, t } = useLanguage()

  return (
    <section
      id="precios"
      aria-labelledby="precios-titulo"
      className="relative -scroll-mt-14 border-t border-navy-700/60 bg-navy-900/40 py-16 sm:py-20 lg:py-28"
    >
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <SectionHeading
            id="precios-titulo"
            eyebrow={t.packages.eyebrow}
            title={
              <>
                {t.packages.titleA} <span className="text-gradient">{t.packages.titleB}</span>
              </>
            }
            lead={t.packages.lead}
          />
          <ActionLink href={linkTo('paginas-web', lang, 'paquetes')} className="mt-8 max-lg:hidden">
            {t.pages.packagesLink}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ActionLink>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {PACKAGES.map((pkg) => {
              const text = t.packages.items[pkg.id]
              return (
                <li key={pkg.id}>
                  <a
                    href={linkTo('paginas-web', lang, `paquete-${pkg.id}`)}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 gap-y-1.5 rounded-sm py-5 outline-none focus-visible:ring-2 focus-visible:ring-electric-400 sm:py-6"
                  >
                    <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-electric-300">
                      {text.name}
                    </h3>
                    <span className="text-xl font-bold tracking-tight text-white tabular-nums">
                      {pkg.price || text.priceFallback}
                    </span>
                    <p className="col-span-2 max-w-lg text-[15px] leading-relaxed text-slate-400">{text.tagline}</p>
                  </a>
                </li>
              )
            })}
          </ul>
          <ActionLink href={linkTo('paginas-web', lang, 'paquetes')} className="mt-7 w-full lg:hidden">
            {t.pages.packagesLink}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
