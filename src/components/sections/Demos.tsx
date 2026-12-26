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

/**
 * Cómo se acomoda una tarjeta según su posición en la grilla (ver DemoCard):
 *  - 'featured': la primera y la última; en horizontal en tablet y escritorio.
 *  - 'wide':     solo con un número impar de demos; en horizontal únicamente en tablet.
 *  - 'normal':   en vertical, con el primer pliegue de la captura en un marco 16:10.
 */
type CardLayout = 'featured' | 'wide' | 'normal'

const CARD = {
  featured: 'sm:col-span-2 sm:flex-row',
  wide: 'sm:col-span-2 sm:flex-row lg:col-span-1 lg:flex-col',
  normal: '',
} as const

const FRAME_WRAP = {
  featured: 'sm:flex sm:w-[46%] sm:shrink-0 sm:items-center sm:py-6',
  wide: 'sm:flex sm:w-[46%] sm:shrink-0 sm:items-center sm:py-6 lg:w-auto lg:shrink lg:items-stretch lg:pb-0 lg:pt-6',
  normal: 'sm:pt-6',
} as const

const ASPECT = {
  featured: 'aspect-[16/10] sm:aspect-[9/16]',
  wide: 'aspect-[16/10] sm:aspect-[9/16] lg:aspect-[16/10]',
  normal: 'aspect-[16/10]',
} as const

const DETAILS = {
  featured: 'sm:justify-center',
  wide: 'sm:justify-center lg:justify-start',
  normal: '',
} as const

const ACTIONS = {
  featured: 'sm:mt-0',
  wide: 'sm:mt-0 lg:mt-auto',
  normal: '',
} as const

/** Textos y acciones de una demo. En las celdas anchas (en horizontal) el bloque queda centrado. */
function DemoDetails({ demo, layout }: { demo: Demo; layout: CardLayout }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <div className={cn('flex min-w-0 flex-1 flex-col p-6 sm:p-7', DETAILS[layout])}>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-400">{text.niche}</p>

      <h3
        className={cn(
          'mt-3 text-xl font-bold tracking-tight text-white',
          layout === 'normal' ? 'sm:text-[1.35rem]' : 'sm:text-2xl',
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

      {/* Un solo botón por tarjeta: "Cotizar" va como enlace de texto, porque dos botones del mismo
          tamaño en cada celda competían con la captura. flex-wrap: si no caben juntos, el enlace
          baja a su propia fila en vez de salirse de la tarjeta. */}
      <div className={cn('mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-7', ACTIONS[layout])}>
        {hasUrl ? (
          <ActionLink variant="primary" external href={demo.url}>
            <ExternalLink className="size-4" aria-hidden="true" />
            {t.demos.open}
          </ActionLink>
        ) : (
          <ActionLink variant="whatsapp" external href={waLink(t.demos.requestMessage(text.title))}>
            <WhatsAppIcon className="size-4" />
            {t.demos.request}
          </ActionLink>
        )}
        <ActionLink variant="ghost" size="link" external href={waLink(t.demos.quoteMessage(text.title))}>
          {t.common.quote}
          <ArrowRight
            className="size-4 text-slate-400 transition-[translate,color] duration-200 ease-out-strong motion-safe:group-hover/btn:translate-x-1 group-hover/btn:text-white"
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
 *
 * Con un número impar de demos, la penúltima quedaría sola en su fila de tablet (2 columnas):
 * por eso ahí también se pone en horizontal ("wide"), y vuelve a la vertical en escritorio.
 */
function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  const { t } = useLanguage()
  const last = DEMOS.length - 1
  const featured = index === 0 || index === last
  const layout: CardLayout = featured ? 'featured' : index === last - 1 && DEMOS.length % 2 === 1 ? 'wide' : 'normal'

  return (
    <GlassCard
      data-reveal=""
      lift
      style={revealDelay((index % 3) * 90)}
      className={cn(
        'group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-navy-800/80 backdrop-blur-md',
        CARD[layout],
      )}
    >
      <div
        className={cn(
          'bg-linear-to-b from-navy-900/90 to-navy-900/30 px-4 pt-5 sm:px-5',
          FRAME_WRAP[layout],
        )}
      >
        <DemoPreviewFrame demo={demo} label={t.demos.preview} aspect={ASPECT[layout]} />
      </div>
      <DemoDetails demo={demo} layout={layout} />
    </GlassCard>
  )
}

/**
 * La invitación final cierra la grilla. En escritorio (3 columnas) las demos llenan completo el
 * renglón de la última tarjeta cuando el número de demos menos 3 deja resto 1 al dividir entre 3
 * (por ejemplo 7 demos): ahí la invitación ocupa un renglón propio, a todo el ancho. Con 6 demos
 * queda un hueco de una columna junto a la última y la invitación lo llena.
 */
const CTA_FULL_ROW = (DEMOS.length - 3) % 3 === 1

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

          <div
            data-reveal=""
            style={revealDelay((count % 3) * 90)}
            className={cn(
              'relative flex min-w-0 flex-col justify-center gap-6 rounded-2xl border border-dashed border-white/20 bg-navy-800/40 p-6 transition-colors duration-300 hover:border-electric-400/60 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between sm:p-7',
              CTA_FULL_ROW ? 'lg:col-span-3' : 'lg:col-span-1 lg:flex-col lg:items-stretch lg:justify-center',
            )}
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
