import { useEffect, useState } from 'react'
import { cn } from '../../lib/site'
// Logo de Verona Digital Studio: la animación (video corto, una sola vez) y la imagen fija de respaldo.
import logoAnimado from '../Logo/logo gif.mp4'
import logoFijo from '../Logo/logo-mark-256.webp'

/**
 * El video y la imagen traen la "V" arriba y el nombre debajo. Aquí se recortan para mostrar
 * solo la "V" (88% del ancho del cuadro, centrada); el nombre va aparte, a la derecha.
 * Las medidas salen de la posición real de la "V" en cada archivo. El degradado inferior
 * tapa el nombre que empieza a asomar en el borde de abajo.
 */
const LOGO_BOX =
  'relative shrink-0 overflow-hidden bg-[#060d1c] [mask-image:linear-gradient(to_bottom,#000_87%,transparent_95%)]'
const LOGO_MEDIA = 'absolute left-1/2 w-[216.6%] max-w-none -translate-x-1/2'

/**
 * Logo animado + nombre completo, en dos líneas. Se usa en el menú, el pie y la página de gracias.
 *
 * La imagen fija es pequeña y viaja con la página. El video (160 KB) no pesa en la carga inicial:
 * solo se pide cuando la página ya terminó de cargar. Y si el visitante pidió reducir el movimiento
 * en su sistema, el logo se queda en la imagen fija.
 * Sin "loop": dura 3 segundos y se detiene, porque lo que se mueve más de 5 necesita botón de pausa.
 */
export function LogoLockup({
  className,
  markClassName = 'size-10 rounded-lg',
  animated = true,
}: {
  className?: string
  /** Tamaño y esquinas del cuadro del logo. Siempre se recorta, nunca se deforma. */
  markClassName?: string
  /** false = solo la imagen fija (por ejemplo en el pie, donde no hace falta repetir el video). */
  animated?: boolean
}) {
  // El video solo se monta cuando le toca: antes no se descarga.
  const [play, setPlay] = useState(false)

  useEffect(() => {
    if (!animated) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Con "reducir movimiento" activado el logo no se anima.
    if (media.matches) return

    const start = () => setPlay(true)
    const onChange = () => {
      if (media.matches) setPlay(false)
    }
    media.addEventListener?.('change', onChange)

    // Espera a que la página termine de cargar: el logo no compite con lo primero que ve el visitante.
    if (document.readyState === 'complete') {
      const timer = window.setTimeout(start, 800)
      return () => {
        window.clearTimeout(timer)
        media.removeEventListener?.('change', onChange)
      }
    }
    window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      media.removeEventListener?.('change', onChange)
    }
  }, [animated])

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span className={cn(LOGO_BOX, markClassName)}>
        {/* Imagen fija: respaldo si el navegador no deja reproducir el video y logo de quien
            prefiere menos movimiento. */}
        <img
          src={logoFijo}
          alt=""
          width={256}
          height={256}
          decoding="async"
          className={cn(LOGO_MEDIA, 'top-[-36.5%]')}
        />
        {play ? (
          <video
            src={logoAnimado}
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            className={cn(LOGO_MEDIA, 'top-[10.9%]')}
          />
        ) : null}
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-[0.09em] text-white">VERONA</span>{' '}
        <span className="mt-[5px] text-[9.5px] font-bold tracking-[0.3em] text-electric-400">
          DIGITAL STUDIO
        </span>
      </span>
    </span>
  )
}
