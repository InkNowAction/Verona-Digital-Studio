import { useLanguage } from '../../i18n'

/**
 * Fila de métricas de credibilidad (proyectos entregados, tiempo de respuesta…).
 * No se muestra hasta que escribas las cifras en src/i18n/parts/prueba-social.ts:
 * solo deben publicarse datos reales.
 */
export function Metrics() {
  const { t } = useLanguage()
  const items = t.metrics.items.filter((item) => item.value.trim() !== '')

  if (items.length === 0) return null

  return (
    <section
      aria-label={t.testimonials.eyebrow}
      data-reveal="fade"
      className="relative isolate border-y border-navy-700/60"
    >
      <dl className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-center gap-x-14 gap-y-6 px-5 py-10 sm:px-8">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col text-center">
            <dd className="order-1 text-4xl font-extrabold leading-none tracking-tight text-white tabular-nums sm:text-5xl">
              {item.value}
            </dd>
            <dt className="order-2 mt-2 text-sm font-semibold text-slate-400">{item.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
