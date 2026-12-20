import { Quote } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { revealDelay } from '../../lib/ui'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'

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
      className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-400/[0.07] blur-[140px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="testimonios-titulo"
          eyebrow={text.eyebrow}
          align="center"
          title={
            <>
              {text.titleA} <span className="text-gradient">{text.titleB}</span>
            </>
          }
          lead={text.lead}
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {text.items.map((item, index) => (
            <li key={index} className="h-full">
              <GlassCard
                data-reveal=""
                style={revealDelay((index % 3) * 90)}
                className="flex h-full flex-col rounded-2xl bg-navy-800/80 p-6 backdrop-blur-md transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-electric-400/40 sm:p-7"
              >
                <Quote className="size-7 text-electric-400" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-200">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="block font-bold text-white">{item.name}</span>
                  <span className="block text-slate-400">
                    {item.business} · {item.city}
                  </span>
                </figcaption>
              </GlassCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
