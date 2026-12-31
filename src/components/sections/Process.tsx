import { PROCESS_STEPS } from '../../data/process'
import { useLanguage } from '../../i18n'
import { revealDelay } from '../../lib/ui'
import { CONTAINER, SectionHeading } from '../ui/Primitives'

/** "Cómo trabajamos": los 3 pasos, unidos por una línea en pantallas grandes. */
export function Process() {
  const { t } = useLanguage()

  return (
    <section
      id="proceso"
      aria-labelledby="proceso-titulo"
      className="relative isolate -scroll-mt-10 overflow-hidden py-14 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 size-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-400/[0.06] blur-[160px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="proceso-titulo"
          eyebrow={t.process.eyebrow}
          align="center"
          title={
            <>
              {t.process.titleA} <span className="text-gradient">{t.process.titleB}</span>
            </>
          }
          lead={t.process.lead}
        />

        <ol className="mt-6 grid sm:mt-12 sm:gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon
            const isLast = index === PROCESS_STEPS.length - 1
            const text = t.process.items[index]

            return (
              <li key={step.number} className="relative">
                {/* Línea que une este paso con el siguiente */}
                {isLast ? null : (
                  <div
                    aria-hidden="true"
                    className="absolute left-full top-[58px] hidden h-px w-8 bg-linear-to-r from-navy-600 to-electric-400 lg:block"
                  >
                    <span className="absolute -right-0.5 -top-[3px] size-[7px] rounded-full bg-electric-400 shadow-[0_0_10px_rgba(0,212,255,0.95)]" />
                  </div>
                )}

                <div
                  data-reveal=""
                  style={revealDelay(index * 130)}
                  className="edge group relative flex h-full flex-col rounded-2xl border border-white/10 bg-navy-800/80 max-sm:before:hidden max-sm:flex-row max-sm:gap-4 max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0 max-sm:bg-transparent max-sm:px-0 max-sm:py-5 p-6 sm:backdrop-blur-md transition-[translate,scale,border-color,box-shadow] duration-300 ease-out motion-safe:hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.8)] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-[52px] place-items-center rounded-xl max-sm:hidden bg-electric-400/10 text-electric-400 ring-1 ring-electric-400/25 ring-inset transition-colors duration-300 group-hover:bg-electric-400/15">
                      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-9 text-3xl font-bold leading-none tracking-[-0.04em] text-electric-400 tabular-nums sm:w-auto sm:text-5xl sm:text-slate-400"
                    >
                      {step.number}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-bold tracking-tight text-white sm:mt-6">{text.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-300 sm:mt-3 sm:text-slate-400">{text.description}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
