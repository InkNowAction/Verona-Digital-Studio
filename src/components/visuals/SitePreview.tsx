import type { CSSProperties } from 'react'
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Droplet, Flame, Menu, Waves } from 'lucide-react'
import { useLanguage } from '../../i18n'
import type { TradeId } from '../../i18n/parts/enganche'
import { cn } from '../../lib/site'
import manati from '../../assets/oficios/manati.webp'
import barberiaPhoto from '../../assets/oficios/portada-barberia.webp'
import plomeriaPhoto from '../../assets/oficios/portada-plomeria.webp'
import techosPhoto from '../../assets/oficios/portada-techos.webp'

/**
 * Aspecto de cada web de ejemplo: la foto, la letra y los colores de la demo de ese oficio.
 * `wide` es el ancho medio de una letra (para que el nombre quepa) y `size` agranda las letras estrechas.
 */
interface Look {
  photo: string
  /** Nombre de la letra en index.css: se carga antes de cambiar de oficio. */
  font: string
  page: string
  name: string
  button: string
  /** Sombra sobre la foto, para que el nombre se lea. */
  shade: string
  list: string
  wide: number
  size: number
}

const LOOKS: Record<TradeId, Look> = {
  barberia: {
    photo: barberiaPhoto,
    font: 'Barlow Condensed',
    page: 'bg-[#15100c]',
    name: "font-['Barlow_Condensed',Impact,sans-serif] font-bold uppercase leading-[0.92]",
    button: 'rounded-[2.5cqw] bg-[#f2a23c] text-[#15100c]',
    shade: 'from-[#0f0b08]/70 via-[#0f0b08]/45',
    list: 'bg-[#15100c] text-[#f7ead8]',
    wide: 0.56,
    size: 1.25,
  },
  techos: {
    photo: techosPhoto,
    font: 'Gloock',
    page: 'bg-[#2b2a33]',
    name: 'font-[Gloock,Georgia,serif] leading-[0.98] tracking-[-0.01em]',
    button: 'rounded-[1.2cqw] bg-[#b5371f] text-white',
    shade: 'from-[#170d0b]/65 via-[#170d0b]/35',
    list: 'bg-white text-[#2a1014]',
    wide: 0.64,
    size: 1,
  },
  plomeria: {
    photo: plomeriaPhoto,
    font: 'Bagel Fat One',
    page: 'bg-[#1c3229]',
    name: "font-['Bagel_Fat_One',ui-rounded,sans-serif] leading-[0.95] -mb-[0.16em] pb-[0.3em]!",
    button: 'rounded-[4cqw] bg-[#c92a1b] text-white',
    shade: 'from-[#10291f]/60 via-[#10291f]/30',
    list: 'bg-white text-[#10291f]',
    wide: 0.68,
    size: 0.96,
  },
}

/** Iniciales de las dos primeras palabras, como en un logo: "Techos García" → TG. */
function initials(name: string): string {
  return name
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => [...word][0])
    .join('') || [...name][0]
}

/** Tamaño del nombre (en % del ancho del celular): grande si es corto, y que quepa la palabra más larga. */
function nameSize(name: string, { wide, size }: Look): number {
  const longest = Math.max(...name.split(/\s+/).map((word) => word.length))
  const byLength = name.length <= 12 ? 17 : name.length <= 20 ? 14 : name.length <= 30 ? 11 : name.length <= 42 ? 9.5 : 8.2
  return Math.max(6.5, Math.min(byLength * size, 86 / (longest * wide)))
}

const PIPE_ICONS = [Droplet, Waves, Flame]

/** Parte baja de cada web, según el oficio: horas para reservar, lista de trabajos o accesos con icono. */
function Services({ trade, items }: { trade: TradeId; items: readonly string[] }) {
  if (trade === 'barberia') {
    return (
      <div className="grid grid-cols-3 gap-[2.2cqw]">
        {items.map((hour, index) => (
          <span
            key={hour}
            className={cn(
              'rounded-[2.5cqw] py-[4.2cqw] text-center text-[5cqw] font-bold tabular-nums',
              index === 1 ? 'bg-[#f2a23c] text-[#15100c]' : 'bg-[#362719] text-[#f7ead8]',
            )}
          >
            {hour}
          </span>
        ))}
      </div>
    )
  }
  if (trade === 'techos') {
    return (
      <div className="divide-y divide-[#ecdfd8]">
        {items.map((item) => (
          <p key={item} className="flex items-center justify-between py-[3.2cqw] text-[5cqw] font-semibold">
            {item}
            <ChevronRight className="size-[5cqw] text-[#b5371f]" strokeWidth={2.5} />
          </p>
        ))}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-3 gap-[2.2cqw]">
      {items.map((item, index) => {
        const Icon = PIPE_ICONS[index]
        return (
          <span
            key={item}
            className="flex min-w-0 flex-col items-center gap-[2.5cqw] rounded-[3.5cqw] bg-[#e8f0ea] px-[1cqw] py-[5cqw] text-[3.9cqw] font-bold"
          >
            <Icon className="size-[8cqw] text-[#c92a1b]" strokeWidth={2} />
            {item}
          </span>
        )
      })}
    </div>
  )
}

/**
 * Una web de ejemplo completa. Las medidas van en cqw: crece y encoge con el celular. La foto ocupa los
 * primeros 140cqw; lo importante de cada una queda por encima de 123cqw, que es lo que se ve en celular.
 */
function Site({ trade, name }: { trade: TradeId; name: string }) {
  const { t } = useLanguage()
  const text = t.hook.trades[trade]
  const look = LOOKS[trade]
  const shown = name || text.sample

  return (
    <div className={cn('flex size-full flex-col', look.page)}>
      <div className="relative h-[140cqw] shrink-0 text-white">
        {/* Prioridad baja: el texto de la portada sale primero y la foto llega justo después. */}
        <img src={look.photo} alt="" width={560} height={784} fetchPriority="low" className="absolute inset-0 size-full object-cover" />
        <div className={cn('absolute inset-0 bg-linear-to-b via-45% to-transparent to-75%', look.shade)} />

        <div className="relative flex h-[23cqw] items-end justify-between px-[6cqw]">
          {trade === 'plomeria' ? (
            <img src={manati} alt="" width={132} height={138} className="size-[14cqw] object-contain" />
          ) : (
            <span className={cn('grid size-[10cqw] place-items-center text-[4.4cqw] font-extrabold uppercase', look.button)}>
              {initials(shown)}
            </span>
          )}
          <Menu className="mb-[1.5cqw] size-[7cqw]" strokeWidth={2.25} />
        </div>

        <div className="relative px-[6cqw] pt-[4cqw]">
          <p
            className={cn('line-clamp-4 text-balance pb-[0.14em] [overflow-wrap:anywhere]', look.name)}
            style={{ fontSize: `${nameSize(shown, look)}cqw` }}
          >
            {shown}
          </p>
          <p className="mt-[1cqw] text-balance text-[4.9cqw] font-semibold leading-snug">{text.tagline}</p>
          <span className={cn('mt-[3.5cqw] inline-block px-[6cqw] py-[3.2cqw] text-[4.8cqw] font-bold', look.button)}>
            {text.button}
          </span>
        </div>
      </div>

      <div className={cn('flex flex-1 flex-col justify-center px-[6cqw]', look.list)}>
        <p className="pb-[3cqw] text-[5.6cqw] font-bold">{text.servicesTitle}</p>
        <Services trade={trade} items={text.services} />
      </div>
    </div>
  )
}

/** Trae las fotos y letras de los otros oficios cuando la página ya cargó: al tocarlos no hay espera ni parpadeo. */
function preloadLooks() {
  for (const look of Object.values(LOOKS)) {
    new Image().src = look.photo
    void document.fonts?.load(`1em "${look.font}"`)
  }
  new Image().src = manati
}

/**
 * Celular con la web de ejemplo del visitante. Al cambiar de oficio, el botón de la web anterior crece
 * hasta convertirse en la nueva (clase "web-nueva" en index.css). Con "reducir movimiento" el cambio
 * es inmediato.
 */
export function SitePreview({ trade, name, className }: { trade: TradeId; name: string; className?: string }) {
  const { t } = useLanguage()
  const [previous, setPrevious] = useState<TradeId | null>(null)
  const current = useRef(trade)

  useEffect(() => {
    if (current.current === trade) return
    setPrevious(current.current)
    current.current = trade
  }, [trade])

  useEffect(() => {
    let timer = 0
    const later = () => {
      timer = window.setTimeout(preloadLooks, 600)
    }
    if (document.readyState === 'complete') later()
    else window.addEventListener('load', later, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', later)
    }
  }, [])

  const text = t.hook.trades[trade]
  const layers = previous && previous !== trade ? [previous, trade] : [trade]

  return (
    <div
      role="img"
      aria-label={t.hook.alt(name || text.sample, text.name)}
      className={cn(
        'rounded-[2.6rem] border-[7px] border-[#1a2c47] bg-[#1a2c47] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(124,236,255,0.25)]',
        className,
      )}
    >
      <div aria-hidden="true" className="relative aspect-[390/800] overflow-hidden rounded-[2.1rem] [container-type:inline-size]">
        {layers.map((layer, index) => (
          <div key={layer} className={cn('absolute inset-0', index > 0 && 'web-nueva')} style={{ zIndex: index } as CSSProperties}>
            <Site trade={layer} name={name} />
          </div>
        ))}
        <span className="absolute left-1/2 top-[3cqw] z-10 h-[5.5cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  )
}
