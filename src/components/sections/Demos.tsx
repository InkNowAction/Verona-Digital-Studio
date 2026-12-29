import { ExternalLink } from 'lucide-react'
import { DEMOS, type Demo } from '../../data/demos'
import { useLanguage } from '../../i18n'
import { cn, displayHost, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, Card, SECTION, SectionHeading } from '../ui/Primitives'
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
          className="absolute inset-0 size-full"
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
      <p className="text-sm font-semibold text-ink">{text.niche}</p>

      <h3 className="mt-3 font-display text-[2rem] font-bold leading-none">{text.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{text.description}</p>

      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
        {text.features.map((feature) => (
          <li key={feature}>{feature}</li>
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
    <Card
      data-reveal=""
      lift
      style={revealDelay((index % 3) * 90)}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-surface max-sm:w-[86%] max-sm:shrink-0 max-sm:snap-start sm:h-full"
    >
      <div className="px-4 pt-5 sm:px-5 sm:pt-6">
        <DemoPreviewFrame demo={demo} label={t.demos.preview} />
      </div>
      <DemoDetails demo={demo} />
    </Card>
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
      className={cn('tono-noche', SECTION)}
    >

      <div className={CONTAINER}>
        <SectionHeading
          id="demos-titulo"
          title={
            <>
              {t.demos.titleA} {t.demos.titleB}
            </>
          }
          lead={t.demos.lead}
        />

        <p className="mt-8 text-[15px] font-semibold sm:hidden">{t.demos.swipe(count)}</p>

        {/* Grilla uniforme: en celular una fila que se desliza con el dedo, 2 columnas en tablet y 3 en escritorio; todas las tarjetas
            ocupan una sola columna (ver DemoCard). */}
        <div className="tira mt-4 flex gap-4 max-sm:-mx-5 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-5 max-sm:pb-3 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {DEMOS.map((demo, index) => (
            <DemoCard key={demo.id} demo={demo} index={index} />
          ))}

          <div
            data-reveal=""
            style={revealDelay((count % 3) * 90)}
            className={cn(
              'relative flex min-w-0 flex-col justify-center gap-6 rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-ink/50 max-sm:w-[86%] max-sm:shrink-0 max-sm:snap-start sm:col-span-2 sm:flex-row sm:items-center sm:justify-between sm:p-7',
              CTA_FULL_ROW ? 'lg:col-span-3' : 'lg:col-span-1 lg:flex-col lg:items-stretch lg:justify-center',
            )}
          >
            <div className="flex min-w-0 items-start gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-[2rem] font-bold leading-none">{t.demos.ctaTitle}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.demos.ctaText}</p>
              </div>
            </div>

            <ActionLink variant="whatsapp" external href={waLink(t.demos.ctaMessage)} className="shrink-0">
              <WhatsAppIcon className="size-4" />
              {t.demos.ctaButton}
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
