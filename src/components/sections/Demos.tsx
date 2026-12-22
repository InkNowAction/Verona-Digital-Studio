import type { ReactNode } from 'react'
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react'
import { DEMOS, type Demo } from '../../data/demos'
import { useLanguage } from '../../i18n'
import { cn, displayHost, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'
import { DemoPreview } from '../visuals/DemoPreview'
import { BrowserFrame } from '../visuals/Frames'

/** Etiqueta discreta: un punto de color indica si la demo está en línea. */
function StatusBadge({ online, children }: { online: boolean; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-slate-300">
      <span aria-hidden="true" className={cn('size-1.5 rounded-full', online ? 'bg-whatsapp' : 'bg-slate-500')} />
      {children}
    </span>
  )
}

/** Captura de la demo dentro de su marco de navegador. Toma las imágenes importadas en src/data/demos.ts. */
function DemoPreviewFrame({ demo, label, aspect }: { demo: Demo; label: string; aspect: string }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <BrowserFrame
      url={hasUrl ? displayHost(demo.url) : undefined}
      label={label}
      className="w-full rounded-b-none border-b-0"
    >
      <div className={cn('relative overflow-hidden', aspect)}>
        <DemoPreview
          imageSrc={demo.image}
          alt={t.demos.previewAlt(text.title)}
          className="absolute inset-0 size-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
        />
        {/* Al pasar el cursor, el pie de la captura se funde con la tarjeta (solo opacidad). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-navy-800/95 to-transparent opacity-0 transition-opacity duration-500 motion-safe:group-hover:opacity-100"
        />
      </div>
    </BrowserFrame>
  )
}

/** Textos y botones de una demo. En las celdas anchas ("featured") el bloque queda centrado. */
function DemoDetails({ demo, featured = false }: { demo: Demo; featured?: boolean }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <div className={cn('flex min-w-0 flex-1 flex-col p-6 sm:p-7', featured && 'sm:justify-center')}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-400">{text.niche}</p>
        <StatusBadge online={hasUrl}>{hasUrl ? t.portfolio.online : t.portfolio.available}</StatusBadge>
      </div>

      <h3
        className={cn(
          'mt-3 text-xl font-bold tracking-tight text-white',
          featured ? 'sm:text-2xl' : 'sm:text-[1.35rem]',
        )}
      >
        {text.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{text.description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {text.features.map((feature) => (
          <li
            key={feature}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-slate-300"
          >
            {feature}
          </li>
        ))}
      </ul>

      {/* flex-wrap + flex-auto: si los dos botones no caben en el ancho de la tarjeta, el segundo
          baja a su propia fila (a todo el ancho) en vez de salirse de la tarjeta. */}
      <div className={cn('mt-auto flex flex-wrap items-center gap-2 pt-7', featured && 'sm:mt-0')}>
        {hasUrl ? (
          <ActionLink variant="primary" external href={demo.url} className="flex-auto">
            <ExternalLink className="size-4" aria-hidden="true" />
            {t.demos.open}
          </ActionLink>
        ) : (
          <ActionLink variant="whatsapp" external href={waLink(t.demos.requestMessage(text.title))} className="flex-1">
            <WhatsAppIcon className="size-4" />
            {t.demos.request}
          </ActionLink>
        )}
        <ActionLink external href={waLink(t.demos.quoteMessage(text.title))} className="flex-auto">
          {t.common.quote}
          <ArrowRight
            className="size-4 text-slate-500 transition-[transform,color] duration-200 ease-out-strong motion-safe:group-hover/btn:translate-x-1 group-hover/btn:text-white"
            aria-hidden="true"
          />
        </ActionLink>
      </div>
    </div>
  )
}

/**
 * Tarjeta de una demo en la grilla Bento. La primera y la última ocupan dos columnas en tablet
 * y escritorio ("featured"): ahí se acomodan en horizontal, con la captura casi completa a la
 * izquierda. Las demás llevan el primer pliegue de la captura en un marco 16:10.
 */
function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  const { t } = useLanguage()
  const featured = index === 0 || index === DEMOS.length - 1

  return (
    <GlassCard
      data-reveal=""
      lift
      style={revealDelay((index % 3) * 90)}
      className={cn(
        'group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-navy-800/80 backdrop-blur-md',
        featured && 'sm:col-span-2 sm:flex-row',
      )}
    >
      <div
        className={cn(
          'bg-linear-to-b from-navy-900/90 to-navy-900/30 px-4 pt-5 sm:px-5',
          featured ? 'sm:flex sm:w-[46%] sm:shrink-0 sm:items-center sm:py-6' : 'sm:pt-6',
        )}
      >
        <DemoPreviewFrame
          demo={demo}
          label={t.demos.preview}
          aspect={featured ? 'aspect-[16/10] sm:aspect-[9/16]' : 'aspect-[16/10]'}
        />
      </div>
      <DemoDetails demo={demo} featured={featured} />
    </GlassCard>
  )
}

/** Catálogo de demos. Se llena solo con el contenido de src/data/demos.ts */
export function Demos() {
  const { t } = useLanguage()
  const count = DEMOS.length

  return (
    <section
      id="demos"
      aria-labelledby="demos-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-navy-700/60 bg-navy-900/40 py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-8%] top-[-10%] size-[520px] rounded-full bg-sky-500/[0.09] blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-8%] size-[520px] rounded-full bg-electric-400/[0.08] blur-[150px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="demos-titulo"
          eyebrow={t.demos.eyebrow}
          align="center"
          title={
            <>
              {t.demos.titleA} <span className="text-gradient">{t.demos.titleB}</span>
            </>
          }
          lead={t.demos.lead}
        />

        {/* Bento: 1 columna en celular, 2 en tablet y 3 en escritorio (ver DemoCard). */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {DEMOS.map((demo, index) => (
            <DemoCard key={demo.id} demo={demo} index={index} />
          ))}

          {/* Invitación final: ancho completo en tablet; en escritorio cierra la fila de la última demo */}
          <div
            data-reveal=""
            style={revealDelay((count % 3) * 90)}
            className="relative flex min-w-0 flex-col justify-center gap-6 rounded-2xl border border-dashed border-white/20 bg-navy-800/40 p-6 transition-colors duration-300 hover:border-electric-400/60 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between sm:p-7 lg:col-span-1 lg:flex-col lg:items-stretch lg:justify-center"
          >
            <div className="flex min-w-0 items-start gap-4">
              <span className="grid size-[52px] shrink-0 place-items-center rounded-xl border border-dashed border-electric-400/50 bg-electric-400/10 text-electric-400">
                <Sparkles className="size-6" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-bold tracking-tight text-white">{t.demos.ctaTitle}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{t.demos.ctaText}</p>
              </div>
            </div>

            <ActionLink variant="whatsapp" external href={waLink(t.demos.ctaMessage)} className="shrink-0">
              <WhatsAppIcon className="size-4" />
              {t.demos.ctaButton}
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out-strong motion-safe:group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
