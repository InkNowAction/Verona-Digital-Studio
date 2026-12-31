import type { HTMLAttributes, MouseEvent, ReactNode } from 'react'
import { cn } from '../../lib/site'

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  /** Tarjeta destacada de su sección: borde y brillo con el acento principal. */
  accent?: boolean
  /** Elevación sutil al pasar el cursor, para tarjetas que se pueden abrir o recorrer. */
  lift?: boolean
}

// Superficie de las tarjetas, definida una sola vez: micro-borde claro sobre el relleno oscuro
// que pone cada sección. Con "accent" el borde y el brillo pasan al color de acento.
const CARD_SURFACE = {
  base: 'border border-white/10',
  accent: 'border border-electric-400/50 shadow-[0_0_60px_-24px_rgba(0,212,255,0.45)]',
} as const

// Elevación al pasar el cursor: sube 4 px, el borde se aclara y la sombra la separa del fondo.
// motion-safe: con "reducir movimiento" activado la tarjeta no se desplaza.
const CARD_LIFT = {
  base: 'transition-[translate,scale,border-color,box-shadow] duration-300 ease-out motion-safe:hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.8)]',
  accent:
    'transition-[translate,scale,border-color,box-shadow] duration-300 ease-out motion-safe:hover:-translate-y-1 hover:border-electric-400 hover:shadow-[0_0_60px_-24px_rgba(0,212,255,0.6)]',
} as const

/**
 * Tarjeta de cristal: superficie oscura con micro-borde y dos detalles de luz.
 *  - ".spotlight": brillo que sigue al cursor.
 *  - ".edge": línea de luz en el borde superior.
 * Ambos estilos están definidos en index.css.
 */
export function GlassCard({ accent = false, lift = false, onMouseMove, className, ...rest }: GlassCardProps) {
  const tone = accent ? 'accent' : 'base'
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
    onMouseMove?.(event)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn('spotlight edge relative', CARD_SURFACE[tone], lift && CARD_LIFT[tone], className)}
      {...rest}
    />
  )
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
  /** 'h1' cuando es el título principal de su página. */
  as?: 'h1' | 'h2'
}

/** Encabezado de sección: etiqueta pequeña + título + texto de apoyo. */
export function SectionHeading({ id, eyebrow, title, lead, align = 'left', as: Heading = 'h2' }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')} data-reveal="">
      <p className="inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.22em] text-electric-400">
        <span aria-hidden="true" className="h-px w-8 bg-electric-400/60" />
        {eyebrow}
        {align === 'center' && <span aria-hidden="true" className="h-px w-8 bg-electric-400/60" />}
      </p>
      <Heading
        id={id}
        className="mt-4 text-balance text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      >
        {title}
      </Heading>
      {lead ? (
        <p className="mt-5 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-relaxed">
          {lead}
        </p>
      ) : null}
    </div>
  )
}
