import { Check } from 'lucide-react'
import { PACKAGES, type SitePackage } from '../../data/paquetes'
import { useLanguage } from '../../i18n'
import { cn, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'

const ICON_BOX =
  'grid size-[52px] place-items-center rounded-xl ring-1 ring-inset'

function PackageCard({ pkg, index }: { pkg: SitePackage; index: number }) {
  const { t } = useLanguage()
  const Icon = pkg.icon
  const text = t.packages.items[pkg.id]
  const price = pkg.price || text.priceFallback

  return (
    <GlassCard
      data-reveal=""
      style={revealDelay((index % 2) * 110)}
      className={cn(
        'group relative flex h-full flex-col rounded-2xl bg-navy-800/80 p-6 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 sm:p-8',
        pkg.popular
          ? 'border-electric-400/60 shadow-[0_0_70px_-28px_rgba(0,212,255,0.8)] hover:border-electric-400'
          : 'hover:border-electric-400/40 hover:shadow-[0_28px_60px_-28px_rgba(0,212,255,0.5)]',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            ICON_BOX,
            pkg.popular
              ? 'bg-electric-400 text-navy-950 ring-electric-300/60 shadow-[0_0_32px_-6px_rgba(0,212,255,0.8)]'
              : 'bg-electric-400/10 text-electric-400 ring-electric-400/25 shadow-[0_0_28px_-6px_rgba(0,212,255,0.6)] transition-colors duration-300 group-hover:bg-electric-400/15',
          )}
        >
          <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        {pkg.popular ? (
          <span className="rounded-full border border-electric-400/60 bg-electric-400/15 px-3 py-1 text-xs font-bold text-electric-300">
            {t.packages.popular}
          </span>
        ) : null}
      </div>

      <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-white">{text.name}</h3>
      <p className="mt-1 text-sm font-semibold text-electric-400">{text.subtitle}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-slate-400">{text.tagline}</p>

      {/* Precio: el de referencia (si lo hay) se muestra tachado */}
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        {pkg.anchorPrice ? (
          <span className="text-lg font-bold text-slate-500 line-through">{pkg.anchorPrice}</span>
        ) : null}
        <span className="text-3xl font-extrabold tracking-tight text-white">{price}</span>
      </p>
      <p className="mt-3 inline-flex rounded-full border border-navy-600 bg-navy-950/50 px-3 py-1 text-xs font-semibold text-slate-300">
        {text.limit}
      </p>

      <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
        {text.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check
              className={cn('mt-0.5 size-4 shrink-0', pkg.popular ? 'text-electric-300' : 'text-electric-400')}
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <ActionLink
          variant={pkg.popular ? 'whatsapp' : 'secondary'}
          external
          href={waLink(text.message)}
          className="w-full"
        >
          <WhatsAppIcon className={pkg.popular ? 'size-5' : 'size-4 text-whatsapp'} />
          {text.cta === 'request' ? t.packages.request : t.packages.start}
        </ActionLink>
      </div>
    </GlassCard>
  )
}

/** Paquetes de sitio web: 3 planes con límites claros y uno a medida. */
export function Packages() {
  const { t } = useLanguage()

  return (
    <section
      id="paquetes"
      aria-labelledby="paquetes-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-400/[0.07] blur-[140px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="paquetes-titulo"
          eyebrow={t.packages.eyebrow}
          align="center"
          title={
            <>
              {t.packages.titleA} <span className="text-gradient">{t.packages.titleB}</span>
            </>
          }
          lead={t.packages.lead}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6">
          {PACKAGES.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
