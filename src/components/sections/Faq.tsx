import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_IDS } from '../../data/faq'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { CONTAINER, SECTION, SectionHeading } from '../ui/Primitives'

/**
 * Preguntas frecuentes en acordeón.
 * Cada pregunta es un botón (se usa con teclado y con lector de pantalla);
 * el contenido cerrado queda oculto también para las tecnologías de apoyo.
 */
export function Faq() {
  const { t } = useLanguage()
  const [open, setOpen] = useState<readonly string[]>([])
  const toggle = (id: string) =>
    setOpen((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  return (
    <section id="faq" aria-labelledby="faq-titulo" className={cn('tono-lima', SECTION)}>
      <div className={cn(CONTAINER, 'grid gap-10 lg:grid-cols-12 lg:gap-12')}>
        <SectionHeading
          id="faq-titulo"
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
          title={
            <>
              {t.faq.titleA} {t.faq.titleB} {t.faq.titleC}
            </>
          }
          lead={t.faq.lead}
        />

        <div data-reveal="fade" className="border-t border-line lg:col-span-7">
          {FAQ_IDS.map((id) => {
            const item = t.faq.items[id]
            const isOpen = open.includes(id)
            const buttonId = `faq-boton-${id}`
            const panelId = `faq-panel-${id}`

            return (
              <div key={id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg py-5 text-left text-lg font-bold outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    {item.question}
                    <ChevronDown
                      className={cn(
                        'size-5 shrink-0 transition-transform duration-200 ease-out-strong',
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
                    <p className="max-w-[62ch] pb-6 text-base leading-relaxed text-muted">{item.answer}</p>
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
