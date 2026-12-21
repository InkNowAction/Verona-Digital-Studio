import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react'
import { DEMOS, type Demo } from '../../data/demos'
import { useLanguage } from '../../i18n'
import { cn, displayHost, waLink } from '../../lib/site'
import { lastRowLayout, revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'
import { DemoPreview } from '../visuals/DemoPreview'
import { BrowserFrame } from '../visuals/Frames'

/** Tarjeta de una demo, con vista previa, detalles y enlaces. */
function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <GlassCard
      data-reveal=""
      style={revealDelay((index % 3) * 90)}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-navy-800/80 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:border-electric-400/40 hover:shadow-[0_28px_60px_-28px_rgba(0,212,255,0.5)]"
    >
      {/* Vista previa dentro de una ventana de navegador */}
      <div className="bg-linear-to-b from-navy-900/90 to-navy-900/30 px-4 pt-5 sm:px-5 sm:pt-6">
        <BrowserFrame
          url={hasUrl ? displayHost(demo.url) : undefined}
          label={t.demos.preview}
          className="rounded-b-none border-b-0"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            {demo.image ? (
              <img
                src={demo.image}
                alt={t.demos.previewAlt(text.title)}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <DemoPreview
                accent={demo.accent}
                icon={demo.icon}
                layout={demo.layout}
                className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            )}
          </div>
        </BrowserFrame>
      </div>

      {/* Detalles */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-400">{text.niche}</p>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold',
              hasUrl
                ? 'border-whatsapp/30 bg-whatsapp/10 text-whatsapp'
                : 'border-navy-600 bg-navy-950/60 text-slate-300',
            )}
          >
            <span
              className={cn('size-1.5 rounded-full', hasUrl ? 'bg-whatsapp' : 'bg-slate-400')}
              aria-hidden="true"
            />
            {hasUrl ? t.portfolio.online : t.portfolio.available}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">{text.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{text.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {text.features.map((feature) => (
            <li
              key={feature}
              className="rounded-full border border-navy-600 bg-navy-950/50 px-3 py-1 text-xs font-semibold text-slate-300"
            >
              {feature}
            </li>
          ))}
        </ul>

        {/* flex-wrap + flex-auto: si los dos botones no caben en el ancho de la tarjeta, el segundo
            baja a su propia fila (a todo el ancho) en vez de salirse de la tarjeta. */}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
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
              className="size-4 text-slate-500 transition-all duration-300 ease-out group-hover/btn:translate-x-1 group-hover/btn:text-white"
              aria-hidden="true"
            />
          </ActionLink>
        </div>
      </div>
    </GlassCard>
  )
}

/** Catálogo de demos. Se llena solo con el contenido de src/data/demos.ts */
export function Demos() {
  const { t } = useLanguage()
  const count = DEMOS.length
  const layout = lastRowLayout(count)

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

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {DEMOS.map((demo, index) => (
            <DemoCard key={demo.id} demo={demo} index={index} />
          ))}

          {/* Invitación final: completa la última fila de la cuadrícula */}
          <div
            data-reveal=""
            style={revealDelay((count % 3) * 90)}
            className={cn(
              'relative flex flex-col gap-6 rounded-2xl border border-dashed border-navy-500 bg-navy-800/40 p-6 transition-colors duration-300 hover:border-electric-400/50 sm:p-7',
              layout.container,
            )}
          >
            <div className="flex items-start gap-4">
              <span className="grid size-[52px] shrink-0 place-items-center rounded-xl border border-dashed border-electric-400/50 bg-electric-400/10 text-electric-400">
                <Sparkles className="size-6" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white">{t.demos.ctaTitle}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{t.demos.ctaText}</p>
              </div>
            </div>

            <ActionLink
              variant="whatsapp"
              external
              href={waLink(t.demos.ctaMessage)}
              className={cn('shrink-0', layout.action)}
            >
              <WhatsAppIcon className="size-4" />
              {t.demos.ctaButton}
              <ArrowRight
                className="size-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
