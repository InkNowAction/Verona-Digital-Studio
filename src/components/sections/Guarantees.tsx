import { GUARANTEES } from '../../data/guarantees'
import { useLanguage } from '../../i18n'
import { revealDelay } from '../../lib/ui'
import { CONTAINER } from '../ui/Primitives'

/** Franja de sellos de confianza, justo debajo de los paquetes. */
export function Guarantees() {
  const { t } = useLanguage()

  return (
    <section id="garantias" aria-label={t.guarantees.label} className="tono-noche">
      <ul className={`${CONTAINER} grid gap-x-8 gap-y-7 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14`}>
        {GUARANTEES.map((guarantee, index) => {
          const Icon = guarantee.icon
          const text = t.guarantees.items[guarantee.id]

          return (
            <li key={guarantee.id} data-reveal="fade" style={revealDelay(index * 60)} className="flex items-start gap-3">
              <Icon className="mt-0.5 size-6 shrink-0 text-mark" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="font-bold leading-snug">{text.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{text.description}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
