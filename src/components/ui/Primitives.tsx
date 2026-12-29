import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/site'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Tarjeta que se puede abrir o recorrer: el borde se marca al pasar el cursor. */
  lift?: boolean
}

/** Tarjeta: superficie lisa con un borde fino. Los colores salen del tono de su sección (index.css). */
export function Card({ lift = false, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'relative border border-line',
        lift && 'transition-colors duration-200 ease-out-strong hover:border-ink/50',
        className,
      )}
      {...rest}
    />
  )
}

/** Ancho máximo común de todas las secciones. */
export const CONTAINER = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10'

/** Espacio vertical común. scroll-mt: el menú fijo no tapa el título al llegar por un enlace. */
export const SECTION = 'scroll-mt-16 py-20 sm:py-24 lg:py-32'

interface SectionHeadingProps {
  /** Id del <h2>, para enlazarlo con su sección (aria-labelledby). */
  id: string
  title: ReactNode
  lead?: ReactNode
  className?: string
}

/** Encabezado de sección: título grande y texto de apoyo. */
export function SectionHeading({ id, title, lead, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-4xl', className)} data-reveal="">
      <h2
        id={id}
        className="text-balance font-display text-[clamp(2.5rem,10.5vw,4.5rem)] font-extrabold leading-[0.95] lg:text-[clamp(3.5rem,5.4vw,5rem)]"
      >
        {title}
      </h2>
      {lead ? <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{lead}</p> : null}
    </div>
  )
}
