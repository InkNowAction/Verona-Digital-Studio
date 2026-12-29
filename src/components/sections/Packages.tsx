import { Check } from 'lucide-react'
import { PACKAGES, type SitePackage } from '../../data/paquetes'
import { useLanguage } from '../../i18n'
import { cn, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, Card, SECTION, SectionHeading } from '../ui/Primitives'

function PackageCard({ pkg, index }: { pkg: SitePackage; index: number }) {
  const { t } = useLanguage()
  const Icon = pkg.icon
  const text = t.packages.items[pkg.id]
  const price = pkg.price || text.priceFallback

  return (
    <Card
      data-reveal=""
      lift
      style={revealDelay((index % 2) * 110)}
      className={cn('flex h-full min-w-0 flex-col rounded-2xl p-6 sm:p-8', pkg.popular ? 'tono-menta' : 'bg-surface')}
    >
      <div className="flex items-start justify-between gap-3">
        <Icon className="size-8" strokeWidth={1.75} aria-hidden="true" />
        {pkg.popular ? (
          <span className="rounded-md bg-ink px-2.5 py-1 text-sm font-semibold text-page">
            {t.packages.popular}
          </span>
        ) : null}
      </div>

      <h3 className="mt-6 font-display text-[2.5rem] font-extrabold leading-none">{text.name}</h3>
      <p className="mt-1 text-sm font-semibold text-ink">{text.subtitle}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">{text.tagline}</p>

      {/* Precio: el de referencia (si lo hay) se muestra tachado */}
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        {pkg.anchorPrice ? (
          <span className="text-lg font-bold text-muted line-through tabular-nums">{pkg.anchorPrice}</span>
        ) : null}
        <span className="font-display text-5xl font-extrabold leading-none tabular-nums">{price}</span>
      </p>
      <p className="mt-3 text-[15px] font-semibold">
        {text.limit}
      </p>

      <ul className="mt-6 space-y-2.5 text-sm text-ink">
        {text.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check
              className={cn('mt-0.5 size-4 shrink-0', pkg.popular ? 'text-ink' : 'text-ink')}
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
          <WhatsAppIcon className={pkg.popular ? 'size-5' : 'size-4'} />
          {text.cta === 'request' ? t.packages.request : t.packages.start}
        </ActionLink>
      </div>
    </Card>
  )
}

/** Paquetes de sitio web: 3 planes con límites claros y uno a medida. */
export function Packages() {
  const { t } = useLanguage()

  return (
    <section
      id="paquetes"
      aria-labelledby="paquetes-titulo"
      className={SECTION}
    >

      <div className={CONTAINER}>
        <SectionHeading
          id="paquetes-titulo"
          title={
            <>
              {t.packages.titleA} {t.packages.titleB}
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
