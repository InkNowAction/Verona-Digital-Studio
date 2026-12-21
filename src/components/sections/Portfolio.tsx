import type { ReactNode } from 'react'
import { ArrowRight, Check, ExternalLink, LayoutGrid, Search } from 'lucide-react'
import { DEMOS, type Demo } from '../../data/demos'
import { LIVE_PROJECTS, type LiveProject } from '../../data/proyectos'
import { useLanguage } from '../../i18n'
import { cn, displayHost, waLink } from '../../lib/site'
import { lastRowLayout, revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'
import { DemoPreview } from '../visuals/DemoPreview'
import { BrowserFrame, PhoneFrame } from '../visuals/Frames'

/** Etiqueta flotante sobre las capturas del proyecto. */
function FloatingTag({ icon, children, className }: { icon: ReactNode; children: ReactNode; className: string }) {
  return (
    <div
      className={cn(
        'absolute z-20 items-center gap-2.5 rounded-xl border border-navy-600 bg-navy-900/95 px-3.5 py-2.5 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur',
        className,
      )}
    >
      {icon}
      {children}
    </div>
  )
}

/** Tarjeta grande de un proyecto real, con capturas en computadora y celular. */
function FeaturedProject({ project }: { project: LiveProject }) {
  const { t } = useLanguage()
  const text = t.portfolio.project

  return (
    <GlassCard
      data-reveal=""
      className="overflow-hidden rounded-3xl bg-navy-800/80 backdrop-blur-md lg:grid lg:grid-cols-12"
    >
      {/* Datos del proyecto */}
      <div className="flex min-w-0 flex-col p-6 sm:p-9 lg:col-span-5 lg:p-11">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-whatsapp/30 bg-whatsapp/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-whatsapp">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-whatsapp opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-whatsapp" />
            </span>
            {t.portfolio.live}
          </span>
          <span className="rounded-full border border-navy-600 bg-navy-900/70 px-3 py-1 text-xs font-semibold text-slate-300">
            {text.niche}
          </span>
        </div>

        <h3 className="mt-6 text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
          {text.title}
        </h3>
        <p className="mt-2 text-lg font-semibold text-electric-400">{text.headline}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-400">{text.description}</p>

        <ul className="mt-6 grid gap-x-4 gap-y-3 text-sm text-slate-200 min-[420px]:grid-cols-2">
          {text.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-electric-400" strokeWidth={2.5} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* mt-auto: los botones quedan al pie de la columna. flex-wrap: si no caben los dos en una
            fila, el segundo baja en vez de invadir la columna de las capturas. */}
        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
          <ActionLink variant="primary" external href={project.url}>
            <ExternalLink className="size-4" aria-hidden="true" />
            {text.visit}
          </ActionLink>
          <ActionLink variant="whatsapp" external href={waLink(t.portfolio.quoteMessage)}>
            <WhatsAppIcon className="size-4" />
            {t.portfolio.likeThis}
          </ActionLink>
        </div>
      </div>

      {/* Capturas del proyecto */}
      <div className="relative flex min-w-0 items-center border-t border-navy-700/60 bg-linear-to-br from-navy-900/80 to-navy-950/40 px-5 pb-24 pt-6 sm:px-8 sm:pb-28 sm:pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:px-10">
        <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0 opacity-70" />

        <div className="relative mx-auto w-full max-w-[640px]">
          <BrowserFrame url={displayHost(project.url)}>
            <img
              src={project.imageDesktop}
              alt={text.imageAltDesktop}
              width={1600}
              height={875}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </BrowserFrame>

          <div className="absolute -bottom-16 right-[3%] z-20 w-[24%] sm:right-[4%]">
            <PhoneFrame src={project.imageMobile} alt={text.imageAltMobile} />
          </div>

          <FloatingTag
            className="-left-3 top-[38%] hidden sm:flex"
            icon={
              <span className="grid size-7 place-items-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon className="size-4" />
              </span>
            }
          >
            {t.portfolio.whatsappOrders}
          </FloatingTag>

          <FloatingTag
            className="-right-3 top-[6%] hidden md:flex"
            icon={
              <span className="grid size-7 place-items-center rounded-full bg-electric-400/15 text-electric-400">
                <Search className="size-4" />
              </span>
            }
          >
            {t.portfolio.readyForGoogle}
          </FloatingTag>
        </div>
      </div>
    </GlassCard>
  )
}

/** Tarjeta compacta de una demo, para la parte baja del Portafolio. */
function DemoTeaser({ demo, index }: { demo: Demo; index: number }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <GlassCard
      data-reveal=""
      style={revealDelay(index * 100)}
      className="flex min-w-0 items-center gap-4 rounded-2xl bg-navy-800/80 p-4 backdrop-blur-md transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-electric-400/40 sm:gap-5 sm:p-5"
    >
      <div className="aspect-[4/3] w-[104px] shrink-0 overflow-hidden rounded-lg ring-1 ring-navy-600 sm:w-[124px]">
        {demo.image ? (
          <img
            src={demo.image}
            alt={t.demos.previewAlt(text.title)}
            width={320}
            height={240}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top"
          />
        ) : (
          <DemoPreview accent={demo.accent} icon={demo.icon} layout={demo.layout} className="size-full" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em]',
            hasUrl ? 'text-whatsapp' : 'text-electric-400',
          )}
        >
          <span className={cn('size-1.5 rounded-full', hasUrl ? 'bg-whatsapp' : 'bg-electric-400')} aria-hidden="true" />
          {hasUrl ? t.portfolio.online : t.portfolio.available}
        </span>
        <h4 className="mt-2 text-lg font-bold tracking-tight text-white">{text.title}</h4>
        <p className="mt-0.5 text-sm text-slate-400">{text.niche}</p>
        <ActionLink
          variant="ghost"
          size="link"
          external={hasUrl}
          href={hasUrl ? demo.url : waLink(t.demos.requestMessage(text.title))}
          className="mt-2 text-electric-400 hover:bg-electric-400/10 hover:text-electric-300"
        >
          {hasUrl ? t.portfolio.open : t.portfolio.request}
          <ArrowRight className="size-4" aria-hidden="true" />
        </ActionLink>
      </div>
    </GlassCard>
  )
}

/** Portafolio: proyectos reales + demos destacadas. */
export function Portfolio() {
  const { t } = useLanguage()
  const highlightedDemos = DEMOS.filter((demo) => demo.inPortfolio)
  const layout = lastRowLayout(highlightedDemos.length)

  return (
    <section
      id="portafolio"
      aria-labelledby="portafolio-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[10%] size-[560px] rounded-full bg-electric-400/[0.08] blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-10%] size-[480px] rounded-full bg-sky-600/[0.08] blur-[140px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="portafolio-titulo"
          eyebrow={t.portfolio.eyebrow}
          title={
            <>
              {t.portfolio.titleA} <span className="text-gradient">{t.portfolio.titleB}</span>
            </>
          }
          lead={t.portfolio.lead}
        />

        <div className="mt-12 space-y-6 lg:mt-16">
          {LIVE_PROJECTS.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
        </div>

        {highlightedDemos.length > 0 ? (
          <div className="mt-14 lg:mt-20">
            <div data-reveal="">
              <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-[1.75rem]">
                {t.portfolio.otherTitle}
              </h3>
              <p className="mt-2 text-[15px] text-slate-400">{t.portfolio.otherLead}</p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {highlightedDemos.map((demo, index) => (
                <DemoTeaser key={demo.id} demo={demo} index={index} />
              ))}

              {/* Enlace al catálogo completo: completa la última fila de la cuadrícula */}
              <a
                href="#demos"
                data-reveal=""
                style={revealDelay(highlightedDemos.length * 100)}
                className={cn(
                  'group relative flex min-w-0 flex-col gap-6 rounded-2xl border border-dashed border-navy-500 bg-navy-800/40 p-4 outline-none transition-colors duration-300 hover:border-electric-400/50 focus-visible:ring-2 focus-visible:ring-electric-400 sm:justify-between sm:p-5 lg:justify-between',
                  layout.container,
                )}
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-[52px] shrink-0 place-items-center rounded-xl border border-dashed border-electric-400/50 bg-electric-400/10 text-electric-400">
                    <LayoutGrid className="size-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-lg font-bold tracking-tight text-white">{t.portfolio.exploreTitle}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{t.portfolio.exploreText}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-electric-400">
                  {t.portfolio.exploreLink}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
