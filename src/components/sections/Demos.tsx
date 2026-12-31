import { useEffect, useState } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { DEMOS, FIRST_DEMO, cardImage, demoImage, type Demo } from '../../data/demos'
import { demoFromUrl } from '../../data/oficios'
import { useLanguage } from '../../i18n'
import type { DemoId } from '../../i18n/parts/demos'
import type { DemoGroup } from '../../i18n/parts/paginas'
import { cn, displayHost, waLink } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { EnglishNotice } from '../ui/EnglishNotice'
import { CONTAINER, GlassCard } from '../ui/Primitives'
import { DemoPreview } from '../visuals/DemoPreview'
import { BrowserFrame } from '../visuals/Frames'

// Marco de la captura en todas las tarjetas: 16:10 con el primer pliegue de la demo (object-cover
// object-top va en DemoPreview). Mismo formato en celular, tablet y escritorio.
const FRAME_ASPECT = 'aspect-[16/10]'

/** Captura de la demo dentro de su marco de navegador. Toma las imágenes importadas en src/data/demos.ts. */
function DemoPreviewFrame({ demo, label }: { demo: Demo; label: string }) {
  const { lang, t } = useLanguage()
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
          imageSrc={cardImage(demo, lang)}
          focus={demo.card ? undefined : demo.focus}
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
    <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-400">{text.niche}</p>

      <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">{text.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{text.description}</p>

      {/* En celular solo se ven la descripción y los botones: con 9 demos, la página se hacía larga. */}
      <ul className="mt-4 flex flex-wrap gap-2 max-sm:hidden">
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
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-5 sm:pt-7">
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
      id={`demo-${demo.id}`}
      style={revealDelay((index % 2) * 90)}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-navy-800/80 backdrop-blur-md"
    >
      <div className="bg-linear-to-b from-navy-900/90 to-navy-900/30 px-4 pt-5 sm:px-5 sm:pt-6">
        <DemoPreviewFrame demo={demo} label={t.demos.preview} />
      </div>
      <DemoDetails demo={demo} />
    </GlassCard>
  )
}

/** Última casilla del catálogo, con la misma forma que las demás: para quien no ve su tipo de negocio. */
function RequestCard({ index }: { index: number }) {
  const { t } = useLanguage()

  return (
    <div
      data-reveal=""
      style={revealDelay((index % 2) * 90)}
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-electric-400/40 bg-electric-400/[0.07]"
    >
      <div className="px-4 pt-5 sm:px-5 sm:pt-6">
        <BrowserFrame label={t.pages.demosRequest.address} className="w-full rounded-b-none border-b-0">
          <div
            className={cn(
              'flex flex-col justify-end bg-linear-to-br from-electric-400 to-sky-500 p-5 sm:p-7',
              FRAME_ASPECT,
            )}
          >
            <p className="max-w-[9ch] text-[clamp(2.25rem,9vw,3rem)] font-bold leading-[0.98] tracking-[-0.04em] text-navy-950 sm:text-4xl lg:text-6xl">
              {t.pages.demosRequest.title}
            </p>
          </div>
        </BrowserFrame>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-balance text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">{t.demos.ctaTitle}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{t.demos.ctaText}</p>
        <div className="mt-auto pt-7">
          <ActionLink variant="whatsapp" external href={waLink(t.demos.ctaMessage)}>
            <WhatsAppIcon className="size-4" />
            {t.demos.ctaButton}
          </ActionLink>
        </div>
      </div>
    </div>
  )
}

/**
 * Entrada: el visitante toca su tipo de negocio y esa demo sale primera y en grande. Las demás quedan
 * debajo, en fila, y cada una baja a su tarjeta. El catálogo de abajo no cambia.
 */
function DemosHero() {
  const { lang, t } = useLanguage()
  const [picked, setPicked] = useState<DemoId>(FIRST_DEMO)
  const text = t.pages.demoPick
  const demo = DEMOS.find((item) => item.id === picked) ?? DEMOS[0]
  const details = t.demos.items[demo.id]

  // Enlaces con el oficio elegido (?oficio=barberia). Va después de pintar para que coincida con el HTML.
  useEffect(() => {
    const fromUrl = demoFromUrl(window.location.search)
    if (fromUrl) setPicked(fromUrl)
  }, [])

  return (
    <section
      id="demos"
      aria-labelledby="demos-titulo"
      className="relative isolate overflow-hidden border-b border-navy-700/60 bg-navy-900/40 pt-[5.25rem] sm:pt-28 lg:pt-32"
    >
      <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0 -z-10" />
      <div className={cn(CONTAINER, 'grid gap-x-12 lg:grid-cols-12 max-lg:pb-10 lg:grid-rows-[1fr_auto_auto_1fr]')}>
        <div className="flex flex-col lg:col-span-7 lg:row-start-2">
          <EnglishNotice />
          <h1
            id="demos-titulo"
            className="text-balance text-[clamp(1.75rem,7.8vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white lg:text-[clamp(2.75rem,4.2vw,3.75rem)]"
          >
            {t.demos.titleA} <span className="text-gradient">{t.demos.titleB}</span>
          </h1>

          <fieldset className="mt-4 lg:mt-8">
            <legend className="mb-2.5 text-lg font-bold text-white lg:text-xl">{text.question}</legend>
            <div className="flex flex-wrap gap-2">
              {DEMOS.map((item) => (
                <label
                  key={item.id}
                  className={cn(
                    'flex min-h-11 cursor-pointer select-none items-center rounded-xl border px-3.5 text-sm font-bold transition-[background-color,border-color,color,scale] duration-200 ease-out-strong has-focus-visible:ring-2 has-focus-visible:ring-electric-400 has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-navy-950 motion-safe:active:scale-[0.97] lg:px-4 lg:text-base',
                    demo.id === item.id
                      ? 'border-electric-400 bg-electric-400 text-navy-950'
                      : 'border-white/20 bg-navy-900 text-white hover:border-white/40',
                  )}
                >
                  <input
                    type="radio"
                    name="negocio-demo"
                    value={item.id}
                    checked={demo.id === item.id}
                    onChange={() => setPicked(item.id)}
                    className="sr-only"
                  />
                  {text.names[item.id]}
                </label>
              ))}
              <a
                href={waLink(t.demos.ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-bold text-electric-400 underline decoration-electric-400/40 underline-offset-4 outline-none hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-electric-400 lg:text-base"
              >
                <WhatsAppIcon className="size-4" />
                {text.other}
              </a>
            </div>
          </fieldset>
        </div>

        {/* La demo elegida, en grande. En celular se ve la parte de arriba. */}
        <div className="mt-5 lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-end">
          <div className="mx-auto h-[330px] max-w-[330px] overflow-hidden rounded-[2.2rem] max-sm:h-[352px] max-sm:max-w-[270px] max-sm:border-[6px] border-[7px] border-navy-600 bg-navy-950 sm:h-[420px] lg:h-[560px] lg:rounded-b-none lg:border-b-0">
            <img
              key={demo.id}
              src={demoImage(demo, lang)}
              alt={t.demos.previewAlt(details.title)}
              width={720}
              height={1360}
              decoding="async"
              className="demo-nueva aspect-[9/17] w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-navy-800 p-5 max-lg:mt-4 lg:col-span-7 lg:row-start-3 lg:mt-7 lg:p-6">
          <div aria-live="polite">
            <h2 className="text-xl font-bold tracking-tight text-white lg:text-2xl">{details.title}</h2>
            <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-slate-300 lg:min-h-[2lh] lg:text-base">
              {details.description}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
            <ActionLink
              variant={demo.url ? 'primary' : 'whatsapp'}
              external
              href={demo.url || waLink(t.demos.requestMessage(details.title))}
            >
              {demo.url ? <ExternalLink className="size-4" aria-hidden="true" /> : <WhatsAppIcon className="size-4" />}
              {demo.url ? t.demos.open : t.demos.request}
            </ActionLink>
            <ActionLink variant="ghost" size="link" external href={waLink(t.demos.quoteMessage(details.title))}>
              {t.common.quote}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </div>

      <nav aria-label={t.pages.demosNav} className="relative border-t border-navy-700/60 bg-navy-950 max-lg:hidden">
        <div className={cn(CONTAINER, 'pt-6 lg:pt-8')}>
          <p className="text-base font-bold text-white">{t.pages.demosNav}</p>
        </div>
        {/* Solo en computadora: en celular ya están los botones de arriba y las tarjetas de abajo. */}
        {/* key: al cambiar de demo, la fila vuelve al principio */}
        <ul key={demo.id} className="mx-auto flex h-[200px] max-w-[84rem] snap-x scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden px-5 pt-3 [scrollbar-width:none] sm:gap-4 sm:px-8 lg:h-[270px] lg:gap-5 lg:px-10">
          {DEMOS.filter((item) => item.id !== demo.id).map((item) => (
            <li key={item.id} className="w-[34vw] max-w-[170px] shrink-0 snap-start lg:w-auto lg:max-w-none lg:flex-1">
              <a
                href={`#demo-${item.id}`}
                className="block rounded-t-[1.4rem] outline-none transition-[translate] duration-300 ease-out-strong focus-visible:ring-2 focus-visible:ring-electric-400 motion-safe:hover:-translate-y-1.5"
              >
                <span className="mb-2 flex min-h-[2lh] items-end text-sm font-semibold leading-tight text-slate-300">{text.names[item.id]}</span>
                <img
                  src={demoImage(item, lang)}
                  alt=""
                  width={720}
                  height={1360}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[9/17] w-full rounded-[1.4rem] border-4 border-navy-600 bg-navy-950 object-cover object-top"
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

const GROUPS: readonly DemoGroup[] = ['autos', 'belleza', 'casa']

/**
 * Catálogo de demos por tipo de negocio. Se llena solo con src/data/demos.ts. Todas las tarjetas miden
 * lo mismo: 1 columna en celular y 2 desde tablet, debajo del nombre de su grupo.
 */
export function Demos() {
  const { t } = useLanguage()

  return (
    <>
      <DemosHero />
      {GROUPS.map((group, position) => {
        const demos = DEMOS.filter((demo) => demo.group === group)
        const text = t.pages.demoGroups[group]
        const last = position === GROUPS.length - 1
        // Con un número impar de tarjetas, el título ocupa la casilla que quedaría vacía (desde tablet).
        const inGrid = (demos.length + (last ? 1 : 0)) % 2 === 1
        const heading = (
          <div
            className={cn(
              'flex flex-col gap-x-10 gap-y-2',
              inGrid ? 'sm:justify-center' : 'sm:flex-row sm:items-baseline sm:justify-between',
            )}
          >
            <h2
              id={`${group}-titulo`}
              className="shrink-0 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white lg:text-5xl"
            >
              {text.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-400 lg:text-lg">{text.text}</p>
            {inGrid && (
              <ul className="mt-6 border-t border-white/10 max-sm:hidden">
                {demos.map((demo) => (
                  <li key={demo.id} className="border-b border-white/10">
                    <a
                      href={`#demo-${demo.id}`}
                      className="group flex min-h-16 items-center justify-between gap-4 rounded text-xl font-bold text-white outline-none transition-colors hover:text-electric-400 focus-visible:ring-2 focus-visible:ring-electric-400 lg:min-h-20 lg:text-2xl"
                    >
                      {t.pages.demoPick.names[demo.id]}
                      <ArrowRight
                        className="size-5 text-electric-400 transition-[translate] duration-200 ease-out-strong motion-safe:group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
        return (
          <section
            key={group}
            id={group}
            aria-labelledby={`${group}-titulo`}
            className={cn(
              'relative -scroll-mt-4 py-10 sm:py-20 lg:py-24',
              position > 0 && 'border-t border-navy-700/60',
              position % 2 === 1 && 'bg-navy-900/40',
            )}
          >
            <div className={CONTAINER}>
              {!inGrid && heading}
              <div className={cn('grid gap-5 sm:grid-cols-2 lg:gap-6', !inGrid && 'mt-7 lg:mt-10')}>
                {inGrid && heading}
                {demos.map((demo, index) => (
                  <DemoCard key={demo.id} demo={demo} index={index} />
                ))}
                {last && <RequestCard index={demos.length} />}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}
