import { PROCESS_STEPS } from '../../data/process'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { CONTAINER, SECTION, SectionHeading } from '../ui/Primitives'

/** "Cómo trabajamos": los 3 pasos, con el número grande porque el orden importa. */
export function Process() {
  const { t } = useLanguage()

  return (
    <section id="proceso" aria-labelledby="proceso-titulo" className={cn('tono-lima', SECTION)}>
      <div className={CONTAINER}>
        <SectionHeading
          id="proceso-titulo"
          title={
            <>
              {t.process.titleA} {t.process.titleB}
            </>
          }
          lead={t.process.lead}
        />

        <ol className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          {PROCESS_STEPS.map((step, index) => {
            const text = t.process.items[index]

            return (
              <li key={step.number} data-reveal="" style={revealDelay(index * 80)} className="flex gap-5 lg:block">
                <span
                  aria-hidden="true"
                  className="w-14 shrink-0 font-display text-[5.5rem] font-extrabold leading-[0.8] tabular-nums lg:block lg:w-auto lg:text-[9rem]"
                >
                  {index + 1}
                </span>
                <div className="lg:mt-7">
                  <h3 className="font-display text-[2rem] font-bold leading-none">{text.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">{text.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
