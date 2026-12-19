import type { AnchorHTMLAttributes } from 'react'
import { cn } from '../../lib/site'

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'whatsapp' | 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  /** Abre el enlace en una pestaña nueva (WhatsApp, sitios externos). */
  external?: boolean
}

const BASE =
  'group/btn relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full font-bold tracking-[-0.01em] whitespace-nowrap transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-out select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 active:translate-y-0 active:scale-[0.98]'

const VARIANTS = {
  whatsapp:
    'bg-whatsapp text-navy-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_30px_-12px_rgba(37,211,102,0.75)] hover:-translate-y-0.5 hover:bg-whatsapp-400 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_16px_36px_-12px_rgba(37,211,102,0.85)]',
  primary:
    'bg-electric-400 text-navy-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_30px_-12px_rgba(0,212,255,0.75)] hover:-translate-y-0.5 hover:bg-electric-300',
  secondary:
    'border border-navy-500 bg-white/[0.04] text-white hover:-translate-y-0.5 hover:border-electric-400/60 hover:bg-electric-400/10',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
} as const

const SIZES = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
  /** Botón redondo de solo icono (sin relleno lateral, para que el icono no se aplaste). */
  icon: 'size-10',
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
