import { cn } from '../../lib/site'
import { useUid } from '../../lib/ui'

/** Icono de marca: una "V" sobre un cuadrado con degradado cian. */
export function LogoMark({ className }: { className?: string }) {
  const gradientId = useUid('vds-logo')

  return (
    <svg viewBox="0 0 48 48" className={cn('shrink-0', className)} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00D4FF" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${gradientId})`} />
      <path
        d="M14 15 24 33.5 34 15"
        fill="none"
        stroke="#060D1A"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Isotipo + nombre completo, en dos líneas. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark className="size-10" />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-extrabold tracking-[0.09em] text-white">VERONA</span>
        <span className="mt-[5px] text-[9.5px] font-bold tracking-[0.3em] text-electric-400">
          DIGITAL STUDIO
        </span>
      </span>
    </span>
  )
}
