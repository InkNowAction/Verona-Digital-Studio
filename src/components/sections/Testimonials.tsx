import { Quote } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { revealDelay } from '../../lib/ui'
import { CONTAINER, Card, SECTION, SectionHeading } from '../ui/Primitives'

/**
 * Testimonios de clientes. No se muestra hasta que agregues opiniones reales
 * en src/i18n/parts/prueba-social.ts (cita, nombre, negocio y ciudad).
 */
export function Testimonials() {
  const { t } = useLanguage()
  const text = t.testimonials

  if (text.items.length === 0) return null

  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-titulo"
      className={cn('tono-menta', SECTION)}
    >

      <div className={CONTAINER}>
        <SectionHeading
          id="testimonios-titulo"
          title={
            <>
              {text.titleA} {text.titleB}
            </>
          }
          lead={text.lead}
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {text.items.map((item, index) => (
            <li key={index} className="h-full">
              <Card
                data-reveal=""
                lift
                style={revealDelay((index % 3) * 90)}
                className="flex h-full flex-col rounded-2xl bg-surface p-6 sm:p-7"
              >
                <Quote className="size-7 text-ink" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="block font-bold text-ink">{item.name}</span>
                  <span className="block text-muted">
                    {item.business} · {item.city}
                  </span>
                </figcaption>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
