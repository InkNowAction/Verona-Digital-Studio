import { cn } from '../../lib/site'
import { useUid } from '../../lib/ui'
// Logo de Verona Digital Studio: la animación (video corto en bucle) y la imagen fija de respaldo.
import logoAnimado from '../Logo/logo gif.mp4'
import logoFijo from '../Logo/logo.jpeg'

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

/**
 * El video y la imagen traen la "V" arriba y el nombre debajo. Aquí se recortan para mostrar
 * solo la "V" (88% del ancho del cuadro, centrada); el nombre va aparte, a la derecha.
 * Las medidas salen de la posición real de la "V" en cada archivo. El degradado inferior
 * tapa el nombre que empieza a asomar en el borde de abajo.
 */
const LOGO_BOX =
  'relative shrink-0 overflow-hidden bg-[#060d1c] [mask-image:linear-gradient(to_bottom,#000_87%,transparent_95%)]'
const LOGO_MEDIA = 'absolute left-1/2 w-[216.6%] max-w-none -translate-x-1/2'

/** Logo animado + nombre completo, en dos líneas. Se usa en el menú, el pie y la página de gracias. */
export function LogoLockup({
  className,
  markClassName = 'size-10 rounded-lg',
}: {
  className?: string
  /** Tamaño y esquinas del cuadro del logo. Siempre se recorta, nunca se deforma. */
  markClassName?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span className={cn(LOGO_BOX, markClassName)}>
        {/* Respaldo si el navegador no deja reproducir el video */}
        <img
          src={logoFijo}
          alt="Verona Digital Studio"
          width={1024}
          height={1024}
          decoding="async"
          className={cn(LOGO_MEDIA, 'top-[-36.5%]')}
        />
        <video
          src={logoAnimado}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className={cn(LOGO_MEDIA, 'top-[10.9%]')}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-extrabold tracking-[0.09em] text-white">VERONA</span>
        <span className="mt-[5px] text-[9.5px] font-bold tracking-[0.3em] text-electric-400">
          DIGITAL STUDIO
        </span>
      </span>
    </span>
  )
}
