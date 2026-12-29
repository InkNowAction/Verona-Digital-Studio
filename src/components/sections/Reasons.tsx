import { useLanguage } from '../../i18n'
import { revealDelay } from '../../lib/ui'
import { CONTAINER } from '../ui/Primitives'

/** Franja bajo el inicio: cuatro razones para elegir la agencia, solo con texto. */
export function Reasons() {
  const { t } = useLanguage()

  return (
    <section aria-label={t.reasons.label} className="tono-noche">
      <ul className={`${CONTAINER} grid gap-x-8 gap-y-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14`}>
        {t.reasons.items.map((reason, index) => (
          <li key={index} data-reveal="fade" style={revealDelay(index * 60)}>
            <p className="font-display text-[1.75rem] font-bold leading-none">{reason.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{reason.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
