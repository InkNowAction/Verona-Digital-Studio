import { Check, ExternalLink, LayoutGrid } from 'lucide-react'
import { DEMOS, type Demo } from '../../data/demos'
import { LIVE_PROJECTS, type LiveProject } from '../../data/proyectos'
import { useLanguage } from '../../i18n'
import { cn, displayHost, waLink } from '../../lib/site'
import { lastRowLayout, revealDelay } from '../../lib/ui'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, Card, SECTION, SectionHeading } from '../ui/Primitives'
import { DemoPreview } from '../visuals/DemoPreview'
import { BrowserFrame, PhoneFrame } from '../visuals/Frames'

/** Tarjeta grande de un proyecto real, con capturas en computadora y celular. */
function FeaturedProject({ project }: { project: LiveProject }) {
  const { t } = useLanguage()
  const text = t.portfolio.project

  return (
    <Card
      data-reveal=""
      className="overflow-hidden rounded-2xl bg-surface lg:grid lg:grid-cols-12"
    >
      {/* Datos del proyecto */}
      <div className="flex min-w-0 flex-col p-6 sm:p-9 lg:col-span-5 lg:p-11">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-ink px-2.5 py-1 text-sm font-semibold text-page">{t.portfolio.live}</span>
          <span className="text-sm font-semibold text-muted">
            {text.niche}
          </span>
        </div>

        <h3 className="mt-6 font-display text-[3.25rem] font-extrabold leading-[0.95]">
          {text.title}
        </h3>
        <p className="mt-2 text-lg font-semibold text-ink">{text.headline}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">{text.description}</p>

        <ul className="mt-6 grid gap-x-4 gap-y-3 text-sm text-ink min-[420px]:grid-cols-2">
          {text.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2.5} aria-hidden="true" />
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
      <div className="relative flex min-w-0 items-center border-t border-line bg-field px-5 pb-24 pt-6 sm:px-8 sm:pb-28 sm:pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:px-10">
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
        </div>
      </div>
    </Card>
  )
}

/** Tarjeta compacta de una demo, para la parte baja del Portafolio. */
function DemoTeaser({ demo, index }: { demo: Demo; index: number }) {
  const { t } = useLanguage()
  const hasUrl = demo.url.trim() !== ''
  const text = t.demos.items[demo.id]

  return (
    <Card
      data-reveal=""
      lift
      style={revealDelay(index * 100)}
      className="flex min-w-0 items-center gap-4 rounded-2xl bg-surface p-4 sm:gap-5 sm:p-5"
    >
      <div className="aspect-[4/3] w-[104px] shrink-0 overflow-hidden rounded-lg ring-1 ring-line sm:w-[124px]">
        <DemoPreview
          imageSrc={demo.image}
          alt={t.demos.previewAlt(text.title)}
          className="size-full"
        />
      </div>

      <div className="min-w-0 flex-1">
        <span className="text-sm font-semibold text-muted">
          {hasUrl ? t.portfolio.online : t.portfolio.available}
        </span>
        <h4 className="mt-2 text-lg font-bold tracking-tight text-ink">{text.title}</h4>
        <p className="mt-0.5 text-sm text-muted">{text.niche}</p>
        <ActionLink
          variant="ghost"
          size="link"
          external={hasUrl}
          href={hasUrl ? demo.url : waLink(t.demos.requestMessage(text.title))}
          className="mt-2 text-ink hover:bg-ink/10 hover:text-ink"
        >
          {hasUrl ? t.portfolio.open : t.portfolio.request}
        </ActionLink>
      </div>
    </Card>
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
      className={SECTION}
    >

      <div className={CONTAINER}>
        <SectionHeading
          id="portafolio-titulo"
          title={
            <>
              {t.portfolio.titleA} {t.portfolio.titleB}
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
          // En celular no se repiten: las demos están completas en la sección siguiente.
          <div className="mt-14 max-sm:hidden lg:mt-20">
            <div data-reveal="">
              <h3 className="font-display text-[2.25rem] font-bold leading-none">
                {t.portfolio.otherTitle}
              </h3>
              <p className="mt-2 text-[15px] text-muted">{t.portfolio.otherLead}</p>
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
                  'group relative flex min-w-0 flex-col gap-6 rounded-2xl border border-dashed border-line bg-surface p-4 outline-none transition-colors duration-300 hover:border-ink/50 focus-visible:ring-2 focus-visible:ring-ink sm:justify-between sm:p-5 lg:justify-between',
                  layout.container,
                )}
              >
                <div className="flex items-start gap-4">
                  <LayoutGrid className="size-7 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <h4 className="text-lg font-bold tracking-tight text-ink">{t.portfolio.exploreTitle}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{t.portfolio.exploreText}</p>
                  </div>
                </div>
                <span className="shrink-0 self-start text-sm font-bold underline decoration-ink/40 underline-offset-4 group-hover:decoration-ink">
                  {t.portfolio.exploreLink}
                </span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
