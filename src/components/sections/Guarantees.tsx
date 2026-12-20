import { GUARANTEES } from '../../data/guarantees'
import { useLanguage } from '../../i18n'
import { revealDelay } from '../../lib/ui'

/**
 * Líneas divisorias de la franja: 2 columnas en móvil y tablet, 4 en escritorio.
 * Con 2 columnas, las de la derecha llevan borde izquierdo y las dos últimas
 * además borde superior. Con 4 columnas, solo borde izquierdo (salvo la primera).
 */
const CELL_BORDERS =
  'border-navy-700/60 max-lg:[&:nth-child(even)]:border-l max-lg:[&:nth-child(n+3)]:border-t lg:border-l lg:first:border-l-0'

/** Franja de sellos de confianza, justo debajo de los paquetes. */
export function Guarantees() {
  const { t } = useLanguage()

  return (
    <section id="garantias" aria-label={t.guarantees.label} className="relative isolate border-y border-navy-700/60">
      <dl className="mx-auto grid w-full max-w-7xl grid-cols-2 lg:grid-cols-4">
        {GUARANTEES.map((guarantee, index) => {
          const Icon = guarantee.icon
          const text = t.guarantees.items[guarantee.id]

          return (
            <div
              key={guarantee.id}
              data-reveal="fade"
              style={revealDelay(index * 80)}
              className={`flex flex-col gap-3 px-4 py-6 sm:flex-row sm:items-start sm:gap-4 sm:px-7 sm:py-7 ${CELL_BORDERS}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric-400/10 text-electric-400 ring-1 ring-electric-400/25 ring-inset">
                <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <dt className="text-[15px] font-bold leading-snug text-white">{text.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-400">{text.description}</dd>
              </div>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
