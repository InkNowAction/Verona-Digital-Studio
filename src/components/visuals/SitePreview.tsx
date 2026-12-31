import type { CSSProperties } from 'react'
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Menu } from 'lucide-react'
import { useLanguage } from '../../i18n'
import type { TradeId } from '../../i18n/parts/enganche'
import { cn } from '../../lib/site'
import cesped from '../../assets/oficios/jardin-cesped.webp'
import mulch from '../../assets/oficios/jardin-mulch.webp'
import poda from '../../assets/oficios/jardin-poda.webp'
import barberiaPhoto from '../../assets/oficios/portada-barberia.webp'
import jardineriaPhoto from '../../assets/oficios/portada-jardineria.webp'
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
  /** Fondo del logo con iniciales. Sin él, usa el del botón. */
  logo?: string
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
  jardineria: {
    photo: jardineriaPhoto,
    font: 'Bricolage Grotesque',
    page: 'bg-[#14301f]',
    name: "font-['Bricolage_Grotesque',ui-sans-serif,sans-serif] font-extrabold leading-[0.9] tracking-[-0.035em]",
    button: 'rounded-[4cqw] bg-[#d42e52] text-white',
    logo: 'rounded-full bg-[#1b8a46] text-white',
    shade: 'from-[#0c1a14]/80 via-[#0c1a14]/45 before:absolute before:inset-0 before:bg-linear-to-r before:from-[#0c1a14]/45 before:to-transparent before:to-80% before:mask-b-from-45% before:mask-b-to-65%',
    list: 'bg-white text-[#12301f]',
    wide: 0.54,
    size: 1.25,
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

/** Fotos de los trabajos de jardinería, en el orden de sus textos. */
const YARD_PHOTOS = [cesped, poda, mulch]

/** Parte baja de cada web, según el oficio: horas para reservar, lista de trabajos o fotos. */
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
      {items.map((item, index) => (
        <span key={item} className="min-w-0 text-center text-[4.4cqw] font-bold">
          <img src={YARD_PHOTOS[index]} alt="" width={200} height={200} className="mb-[1.8cqw] aspect-square w-full rounded-[3.5cqw] object-cover" />
          {item}
        </span>
      ))}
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
          <span className={cn('grid size-[10cqw] place-items-center text-[4.4cqw] font-extrabold uppercase', look.logo ?? look.button)}>
            {initials(shown)}
          </span>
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
  for (const photo of YARD_PHOTOS) new Image().src = photo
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
