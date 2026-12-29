import type { ReactNode } from 'react'
import { Lock } from 'lucide-react'
import { cn } from '../../lib/site'

interface BrowserFrameProps {
  /** Dirección que se muestra en la barra (solo el dominio). */
  url?: string
  /** Texto cuando la demo todavía no tiene enlace. */
  label?: string
  className?: string
  children: ReactNode
}

/** Ventana de navegador que enmarca una captura o una vista previa. */
export function BrowserFrame({ url, label, className, children }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-line bg-surface ',
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface px-3 py-2 sm:px-3.5">
        <div className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-ink/30" />
          <span className="size-2.5 rounded-full bg-ink/30" />
          <span className="size-2.5 rounded-full bg-ink/30" />
        </div>
        <div className="mx-auto flex h-6 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-field px-3 text-[11px] font-medium text-muted sm:text-xs">
          <Lock className="size-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{url || label || 'Vista previa'}</span>
        </div>
        <div className="w-[52px] shrink-0" aria-hidden="true" />
      </div>
      <div className="relative bg-page">{children}</div>
    </div>
  )
}

/** Celular que enmarca una captura en formato móvil. */
export function PhoneFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-[2.4rem] border-[5px] border-frame bg-frame',
        '',
        className,
      )}
    >
      <div className="relative aspect-[390/800] overflow-hidden rounded-[2rem] bg-page">
        <img
          src={src}
          alt={alt}
          width={560}
          height={1149}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top"
        />
        {/* Muesca del celular */}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1.5 h-[4%] w-[34%] -translate-x-1/2 rounded-full bg-frame"
        />
      </div>
    </div>
  )
}
