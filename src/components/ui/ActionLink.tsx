import type { AnchorHTMLAttributes } from 'react'
import { cn } from '../../lib/site'

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'whatsapp' | 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon' | 'link'
  /** Abre el enlace en una pestaña nueva (WhatsApp, sitios externos). */
  external?: boolean
}

// Sin altura fija ni "white-space: nowrap": cuando la etiqueta no cabe en el ancho disponible
// pasa a dos líneas y el botón crece, en vez de salirse de su tarjeta o de la pantalla.
// (cn() solo concatena clases: un "w-full" de quien lo usa no podía con el texto sin salto.)
const BASE =
  'group/btn relative inline-flex min-w-0 cursor-pointer items-center justify-center gap-2.5 rounded-full text-center font-bold leading-snug tracking-[-0.01em] text-balance transition-[translate,scale,background-color,border-color,box-shadow,color] duration-200 ease-out-strong active:duration-[160ms] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 active:translate-y-0 motion-safe:active:scale-[0.98]'

// Brillo suave solo en los botones rellenos (whatsapp, primary). Los secundarios llevan un borde
// fino claro, sin tinte de acento. motion-safe: con "reducir movimiento" no se elevan.
const VARIANTS = {
  whatsapp:
    'bg-whatsapp text-navy-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_24px_-14px_rgba(37,211,102,0.6)] motion-safe:hover:-translate-y-0.5 hover:bg-whatsapp-400 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_28px_-14px_rgba(37,211,102,0.7)]',
  primary:
    'bg-electric-400 text-navy-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_24px_-14px_rgba(0,212,255,0.6)] motion-safe:hover:-translate-y-0.5 hover:bg-electric-300',
  secondary:
    'border border-white/20 bg-white/[0.04] text-white motion-safe:hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.07]',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
} as const

// Altura mínima, nunca fija: una etiqueta de dos líneas hace más alto el botón.
const SIZES = {
  sm: 'min-h-10 px-4 py-2 text-sm',
  md: 'min-h-12 px-6 py-2 text-[15px]',
  lg: 'min-h-14 px-7 py-3 text-base',
  /** Botón redondo de solo icono (sin relleno lateral, para que el icono no se aplaste). */
  icon: 'size-10 shrink-0',
  /** Enlace con icono y sin relleno a la izquierda: su texto queda alineado con el de arriba. */
  link: 'min-h-10 py-2 pr-4 text-sm',
} as const

/** Clases de un botón. Sirve para ActionLink y para un <button> que deba verse igual. */
export function actionClasses(
  variant: NonNullable<ActionLinkProps['variant']> = 'secondary',
  size: NonNullable<ActionLinkProps['size']> = 'md',
  className?: string,
): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className)
}

/** Botón basado en un enlace real <a> (funciona sin JavaScript y sin bloqueadores de pop-ups). */
export function ActionLink({
  variant = 'secondary',
  size = 'md',
  external = false,
  className,
  children,
  ...rest
}: ActionLinkProps) {
  return (
    <a
      className={actionClasses(variant, size, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}
