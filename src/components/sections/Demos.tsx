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

// Marco de la captura en todas las tarjetas: 16:10 con el primer pliegue de la demo (object-cover
// object-top va en DemoPreview). Mismo formato en celular, tablet y escritorio.
const FRAME_ASPECT = 'aspect-[16/10]'

/** Captura de la demo dentro de su marco de navegador. Toma las imágenes importadas en src/data/demos.ts. */
function DemoPreviewFrame({ demo, label }: { demo: Demo; label: string }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <BrowserFrame
      url={hasUrl ? displayHost(demo.url) : undefined}
      label={label}
      className="w-full rounded-b-none border-b-0"
    >
      <div className={cn('relative overflow-hidden', FRAME_ASPECT)}>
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

/** Textos y acciones de una demo, debajo de la captura. */
function DemoDetails({ demo }: { demo: Demo }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-400">{text.niche}</p>

      <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">{text.title}</h3>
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

      {/* Un solo botón por tarjeta: "Cotizar" va como enlace de texto. flex-wrap: si no caben juntos,
          el enlace baja a su propia fila en vez de salirse de la tarjeta. mt-auto: las acciones quedan
          al pie en todas las tarjetas de la fila. */}
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-7">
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
 * Tarjeta de una demo. Todas son iguales: una sola columna y en vertical (captura arriba, textos y
 * acciones abajo), sin tarjetas destacadas ni anchas en ningún tamaño de pantalla.
 * h-full + flex-col: las de una misma fila quedan de la misma altura.
 */
function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  const { t } = useLanguage()

  return (
    <GlassCard
      data-reveal=""
      lift
      style={revealDelay((index % 3) * 90)}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-navy-800/80 backdrop-blur-md"
    >
      <div className="bg-linear-to-b from-navy-900/90 to-navy-900/30 px-4 pt-5 sm:px-5 sm:pt-6">
        <DemoPreviewFrame demo={demo} label={t.demos.preview} />
      </div>
      <DemoDetails demo={demo} />
    </GlassCard>
  )
}

/**
 * La invitación final va a todo el ancho de la grilla en tablet y escritorio. En escritorio (3 columnas)
 * solo cabe junto a las demos cuando su última fila deja exactamente un lugar libre (número de demos
 * con resto 2 al dividir entre 3); con 7 demos deja dos, así que ocupa un renglón propio.
 */
const CTA_FULL_ROW = DEMOS.length % 3 !== 2

/** Catálogo de demos. Se llena solo con el contenido de src/data/demos.ts */
export function Demos() {
  const { t } = useLanguage()
  const count = DEMOS.length

  return (
    <section
      id="demos"
      aria-labelledby="demos-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden border-b border-navy-700/60 bg-navy-900/40 pb-20 pt-28 sm:pb-24 sm:pt-36 lg:pb-32 lg:pt-44"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-8%] top-[-10%] size-[520px] rounded-full bg-sky-500/[0.09] blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-8%] size-[520px] rounded-full bg-electric-400/[0.08] blur-[150px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          as="h1"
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

        {/* Grilla uniforme: 1 columna en celular, 2 en tablet y 3 en escritorio; todas las tarjetas
            ocupan una sola columna (ver DemoCard). */}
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
