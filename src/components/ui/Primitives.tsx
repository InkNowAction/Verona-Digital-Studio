import type { HTMLAttributes, MouseEvent, ReactNode } from 'react'
import { cn } from '../../lib/site'

/**
 * Tarjeta de cristal con dos detalles:
 *  - ".spotlight": brillo que sigue al cursor.
 *  - ".edge": línea de luz en el borde superior.
 * Ambos estilos están definidos en index.css.
 */
export function GlassCard({
  onMouseMove,
  className,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
    onMouseMove?.(event)
  }

  return <div onMouseMove={handleMouseMove} className={cn('spotlight edge relative', className)} {...rest} />
}

/** Ancho máximo común de todas las secciones. */
export const CONTAINER = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10'

interface SectionHeadingProps {
  /** Id del <h2>, para enlazarlo con su sección (aria-labelledby). */
  id: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
}

/** Encabezado de sección: etiqueta pequeña + título + texto de apoyo. */
export function SectionHeading({ id, eyebrow, title, lead, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')} data-reveal="">
      <p className="inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.22em] text-electric-400">
        <span aria-hidden="true" className="h-px w-8 bg-electric-400/60" />
        {eyebrow}
        {align === 'center' && <span aria-hidden="true" className="h-px w-8 bg-electric-400/60" />}
      </p>
      <h2
        id={id}
        className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-5 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-relaxed">
          {lead}
        </p>
      ) : null}
    </div>
  )
}
