import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Droplet, Flame, Menu, Waves } from 'lucide-react'
import { useLanguage } from '../../i18n'
import type { TradeId } from '../../i18n/parts/enganche'
import { cn } from '../../lib/site'

/** Aspecto de cada web de ejemplo. `wide` es el ancho medio de una letra, para que el nombre quepa. */
interface Look {
  page: string
  name: string
  text: string
  button: string
  list: string
  wide: number
}

const LOOKS: Record<TradeId, Look> = {
  barberia: {
    page: 'bg-[#15100c] text-[#f7ead8]',
    name: 'font-extrabold uppercase tracking-[-0.04em] leading-[0.92]',
    text: 'text-[#d9c7b0]',
    button: 'bg-[#f2a23c] text-[#15100c]',
    list: 'bg-[#211811]',
    wide: 0.74,
  },
  techos: {
    page: 'bg-[#fbe6cc] text-[#1c2a44]',
    name: 'font-serif font-bold tracking-[-0.03em] leading-[1]',
    text: 'text-[#4a4a57]',
    button: 'bg-[#1c2a44] text-white',
    list: 'bg-white',
    wide: 0.6,
  },
  plomeria: {
    page: 'bg-[#eaf6ff] text-[#062a52]',
    name: 'font-extrabold tracking-[-0.045em] leading-[0.98]',
    text: 'text-[#35557a]',
    button: 'bg-[#0b63ce] text-white',
    list: 'bg-white',
    wide: 0.62,
  },
}

/** Tamaño del nombre (en % del ancho del celular): grande si es corto, y que quepa la palabra más larga. */
function nameSize(name: string, wide: number): number {
  const longest = Math.max(...name.split(/\s+/).map((word) => word.length))
  const byLength = name.length <= 12 ? 17 : name.length <= 20 ? 14 : name.length <= 30 ? 11 : name.length <= 42 ? 9.5 : 8.2
  return Math.max(6.5, Math.min(byLength, 86 / (longest * wide)))
}

/** Poste de barbero, de lado a lado. */
function BarberArt() {
  return (
    <svg viewBox="0 0 300 210" className="size-full overflow-visible" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="poste" width="66" height="66" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <rect width="66" height="66" fill="#f7ead8" />
          <rect width="66" height="18" fill="#c8372d" />
          <rect y="33" width="66" height="18" fill="#24497f" />
        </pattern>
        <linearGradient id="poste-luz" x2="0" y2="1">
          <stop stopColor="#000" stopOpacity=".55" />
          <stop offset=".28" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".65" />
        </linearGradient>
        <radialGradient id="foco">
          <stop stopColor="#f2a23c" stopOpacity=".5" />
          <stop offset="1" stopColor="#f2a23c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="170" cy="100" r="150" fill="url(#foco)" />
      <g transform="rotate(-14 150 105)">
        <rect x="42" y="66" width="330" height="82" fill="url(#poste)" />
        <rect x="42" y="66" width="330" height="82" fill="url(#poste-luz)" />
        <rect x="22" y="56" width="26" height="102" rx="7" fill="#d59a45" />
        <rect x="22" y="56" width="26" height="102" rx="7" fill="url(#poste-luz)" />
        <path d="M22 72a35 35 0 0 0 0 70z" fill="#d59a45" />
        <path d="M22 72a35 35 0 0 0 0 70z" fill="url(#poste-luz)" />
      </g>
    </svg>
  )
}

/** Casa con techo de tejas y sol bajo. */
function RoofArt() {
  return (
    <svg viewBox="0 0 300 210" className="size-full overflow-visible" preserveAspectRatio="xMidYMax slice">
      <defs>
        <pattern id="tejas" width="28" height="30" patternUnits="userSpaceOnUse">
          <rect width="28" height="30" fill="#b8492b" />
          <path d="M0 0h28v9a14 10 0 0 1-28 0z" fill="#d2613c" />
          <path d="M-14 15h28v9a14 10 0 0 1-28 0zM14 15h28v9a14 10 0 0 1-28 0z" fill="#c55532" />
        </pattern>
        <linearGradient id="techo-luz">
          <stop stopColor="#3d120a" stopOpacity=".5" />
          <stop offset=".55" stopColor="#3d120a" stopOpacity="0" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity=".4" />
        </linearGradient>
        <linearGradient id="muro">
          <stop stopColor="#dcc9b2" />
          <stop offset=".6" stopColor="#fffaf2" />
        </linearGradient>
        <linearGradient id="sol" x2="0" y2="1">
          <stop stopColor="#ffc766" />
          <stop offset="1" stopColor="#f28a3a" />
        </linearGradient>
      </defs>
      <circle cx="236" cy="62" r="42" fill="url(#sol)" />
      <path d="M0 176c44-34 92-30 140-8s110 12 160-18v60H0z" fill="#8fae83" />
      <rect x="44" y="130" width="212" height="80" fill="url(#muro)" />
      <rect x="44" y="130" width="212" height="14" fill="#1c2a44" opacity=".14" />
      <rect x="196" y="38" width="24" height="52" fill="#8d3a24" />
      <path d="M150 26 278 134H22z" fill="url(#tejas)" />
      <path d="M150 26 278 134H22z" fill="url(#techo-luz)" />
      <path d="M150 26 278 134h-15L150 39 37 134H22z" fill="#7d2f1c" />
      <rect x="72" y="156" width="42" height="34" rx="2" fill="#7fb4cf" />
      <path d="M93 156v34M72 173h42" stroke="#fffaf2" strokeWidth="4" />
      <path d="M132 210v-52a18 18 0 0 1 36 0v52z" fill="#1c2a44" />
      <rect x="186" y="156" width="42" height="34" rx="2" fill="#7fb4cf" />
      <path d="M207 156v34M186 173h42" stroke="#fffaf2" strokeWidth="4" />
    </svg>
  )
}

/** Tubería con llave y agua. */
function PipeArt() {
  return (
    <svg viewBox="0 0 300 210" className="size-full overflow-visible" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="tubo" x2="0" y2="1">
          <stop stopColor="#e8a06a" />
          <stop offset=".3" stopColor="#ffd9b5" />
          <stop offset="1" stopColor="#a8552a" />
        </linearGradient>
        <linearGradient id="tubo-v">
          <stop stopColor="#e8a06a" />
          <stop offset=".3" stopColor="#ffd9b5" />
          <stop offset="1" stopColor="#a8552a" />
        </linearGradient>
      </defs>
      <path d="M0 40h150a46 46 0 0 1 46 46v14h-44V90a6 6 0 0 0-6-6H0z" fill="url(#tubo)" />
      <rect x="58" y="32" width="22" height="60" rx="5" fill="url(#tubo)" />
      <rect x="144" y="92" width="60" height="22" rx="5" fill="url(#tubo-v)" />
      <rect x="106" y="16" width="14" height="28" fill="#a8552a" />
      <rect x="78" y="4" width="70" height="16" rx="8" fill="#e5483a" />
      <path d="M174 124c12 17 17 24 17 32a17 17 0 0 1-34 0c0-8 5-15 17-32z" fill="#1b8bf0" />
      <path d="M0 176c30-14 60-14 90 0s60 14 90 0 60-14 120 0v34H0z" fill="#1b8bf0" />
      <path d="M0 190c30-12 60-12 90 0s60 12 90 0 60-12 120 0v20H0z" fill="#0b63ce" />
    </svg>
  )
}

const ART: Record<TradeId, () => ReactNode> = { barberia: BarberArt, techos: RoofArt, plomeria: PipeArt }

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
              'rounded-[2.5cqw] py-[3cqw] text-center text-[4.7cqw] font-bold tabular-nums',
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
      <div className="divide-y divide-[#eadfce]">
        {items.map((item) => (
          <p key={item} className="flex items-center justify-between py-[2.4cqw] text-[4.8cqw] font-semibold">
            {item}
            <ChevronRight className="size-[5cqw] text-[#b8492b]" strokeWidth={2.5} />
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
            className="flex min-w-0 flex-col items-center gap-[2.5cqw] rounded-[3.5cqw] bg-[#eaf6ff] px-[1cqw] py-[4cqw] text-[3.9cqw] font-bold"
          >
            <Icon className="size-[8cqw] text-[#0b63ce]" strokeWidth={2} />
            {item}
          </span>
        )
      })}
    </div>
  )
}

/** Una web de ejemplo completa. Las medidas van en cqw: crece y encoge con el celular. */
function Site({ trade, name }: { trade: TradeId; name: string }) {
  const { t } = useLanguage()
  const text = t.hook.trades[trade]
  const look = LOOKS[trade]
  const Art = ART[trade]
  const shown = name || text.sample
  const centered = trade === 'barberia'

  return (
    <div className={cn('flex size-full flex-col', look.page)}>
      <div className="flex items-center justify-between px-[6cqw] pt-[12cqw]">
        <span className={cn('grid size-[10cqw] place-items-center rounded-full text-[5cqw] font-extrabold uppercase', look.button)}>
          {[...shown][0]}
        </span>
        <Menu className="size-[7cqw]" strokeWidth={2.25} />
      </div>

      <div className={cn('relative z-10 px-[6cqw] pt-[5cqw]', centered && 'text-center')}>
        <p
          className={cn('line-clamp-4 pb-[0.14em] [overflow-wrap:anywhere]', look.name)}
          style={{ fontSize: `${nameSize(shown, look.wide)}cqw` }}
        >
          {shown}
        </p>
        <p className={cn('mt-[1.5cqw] text-balance text-[4.9cqw] font-medium leading-snug', look.text)}>{text.tagline}</p>
        <span className={cn('mt-[4.5cqw] inline-block rounded-full px-[6.5cqw] py-[3.2cqw] text-[4.8cqw] font-bold', look.button)}>
          {text.button}
        </span>
      </div>

      <div className="mt-[4cqw] min-h-[60cqw] flex-1">
        <Art />
      </div>

      <div className={cn('relative shrink-0 px-[6cqw] pb-[8cqw] pt-[5cqw]', look.list)}>
        <p className="pb-[3cqw] text-[5.4cqw] font-bold">{text.servicesTitle}</p>
        <Services trade={trade} items={text.services} />
      </div>
    </div>
  )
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
