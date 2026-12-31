import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FaqId } from '../../i18n/parts/faq-contacto'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { CONTAINER, SectionHeading } from '../ui/Primitives'

/**
 * Preguntas frecuentes en acordeón.
 * Cada pregunta es un botón (se usa con teclado y con lector de pantalla);
 * el contenido cerrado queda oculto también para las tecnologías de apoyo.
 * Cada página elige sus preguntas (src/data/faq.ts).
 */
export function Faq({ ids, defaultOpen }: { ids: readonly FaqId[]; defaultOpen?: FaqId }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState<readonly string[]>(defaultOpen ? [defaultOpen] : [])
  const toggle = (id: string) =>
    setOpen((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="relative isolate -scroll-mt-14 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-400/[0.07] blur-[140px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="faq-titulo"
          eyebrow={t.faq.eyebrow}
          align="center"
          title={
            <>
              {t.faq.titleA} <span className="text-gradient">{t.faq.titleB}</span> {t.faq.titleC}
            </>
          }
          lead={t.faq.lead}
        />

        <div data-reveal="" className="mx-auto mt-12 grid max-w-3xl gap-3 lg:mt-16">
          {ids.map((id) => {
            const item = t.faq.items[id]
            const isOpen = open.includes(id)
            const buttonId = `faq-boton-${id}`
            const panelId = `faq-panel-${id}`

            return (
              <div
                key={id}
                className={cn(
                  'rounded-2xl border transition-colors duration-300',
                  isOpen
                    ? 'border-electric-400/40 bg-navy-800/80'
                    : 'border-white/10 bg-navy-800/50 hover:border-white/25',
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-bold text-white outline-none transition-colors duration-200 hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-electric-400 sm:px-6 sm:text-lg"
                  >
                    {item.question}
                    <ChevronDown
                      className={cn(
                        'size-5 shrink-0 text-electric-400 transition-transform duration-300 ease-out',
                        isOpen && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[15px] leading-relaxed text-slate-400 sm:px-6 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
