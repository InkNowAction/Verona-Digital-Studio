import { GUARANTEES, type Guarantee } from '../../data/guarantees'
import { useLanguage } from '../../i18n'
import { revealDelay } from '../../lib/ui'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'

function GuaranteeCard({ guarantee, index }: { guarantee: Guarantee; index: number }) {
  const { t } = useLanguage()
  const Icon = guarantee.icon
  const text = t.guarantees.items[guarantee.id]

  return (
    <GlassCard
      data-reveal=""
      style={revealDelay((index % 4) * 90)}
      className="group h-full rounded-2xl bg-navy-800/80 p-6 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:border-electric-400/40 hover:shadow-[0_28px_60px_-28px_rgba(0,212,255,0.5)] sm:p-7"
    >
      <span className="grid size-[52px] place-items-center rounded-xl bg-electric-400/10 text-electric-400 ring-1 ring-electric-400/25 ring-inset shadow-[0_0_28px_-6px_rgba(0,212,255,0.6)] transition-colors duration-300 group-hover:bg-electric-400/15">
        <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-xl font-bold tracking-tight text-white">{text.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{text.description}</p>
    </GlassCard>
  )
}

/** Propiedad y garantías: reglas claras sobre lo que es del cliente. */
export function Guarantees() {
  const { t } = useLanguage()

  return (
    <section
      id="garantias"
      aria-labelledby="garantias-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-10%] size-[520px] rounded-full bg-electric-400/[0.07] blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-10%] size-[480px] rounded-full bg-sky-600/[0.08] blur-[140px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="garantias-titulo"
          eyebrow={t.guarantees.eyebrow}
          title={
            <>
              {t.guarantees.titleA} <span className="text-gradient">{t.guarantees.titleB}</span>
            </>
          }
          lead={t.guarantees.lead}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {GUARANTEES.map((guarantee, index) => (
            <GuaranteeCard key={guarantee.id} guarantee={guarantee} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
