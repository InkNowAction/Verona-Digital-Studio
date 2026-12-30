import { useEffect, useState, type CSSProperties } from 'react'
import {
  ChartColumn,
  CodeXml,
  Database,
  Pause,
  Play,
  Rocket,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { useUid } from '../../lib/ui'

/** Barra vertical con las esquinas de arriba redondeadas, anclada a la línea base. */
function barPath(x: number, baseline: number, width: number, height: number, radius = 4): string {
  const top = baseline - height
  const r = Math.min(radius, width / 2, height)
  return [
    `M${x} ${baseline}`,
    `V${top + r}`,
    `Q${x} ${top} ${x + r} ${top}`,
    `H${x + width - r}`,
    `Q${x + width} ${top} ${x + width} ${top + r}`,
    `V${baseline}`,
    'Z',
  ].join(' ')
}

const BAR_HEIGHTS = [20, 32, 25, 40, 34, 52, 44, 56]
const BAR_BASELINE = 230
const BAR_X = [270, 301, 332, 363, 394, 425, 456, 487]
/** Retraso de cada barra: los huecos se acortan (80, 70, 60…), así el grupo no suena a metrónomo. */
const BAR_DELAY = [0, 80, 150, 210, 260, 305, 345, 380]

/** Paleta de las dos pantallas: el fondo del sitio, superficies slate, el cian de la marca y el verde del CTA. */
const INK = '#07111F'
const CARD = '#0F1B2D'
const LINE = '#FFFFFF'
const VALUE = '#F1F5F9'
const TEXT = '#CBD5E1'
const MUTED = '#94A3B8'
const FAINT = '#64748B'
const CYAN = '#00D4FF'
const CYAN_HI = '#00E5FF'
const GREEN = '#25D366'

const SIDEBAR_ROWS = [118, 142, 166]
const KPI_X = [255, 395, 535]
/** Avance de la barra de cada indicador, en porcentaje. */
const KPI_FILL = [46, 72, 58]
/** La conversión va en la tarjeta del medio: la de la derecha queda tapada por un icono flotante. */
const CONVERSION_KPI = 1

const LAPTOP_CARD_X = [33, 127, 221]
/** Trazos de los iconos de las tarjetas de la laptop, centrados en (0, 0). */
const LAPTOP_ICONS = [
  'M-1.4-2.6-4 0 1.4 2.6M1.4-2.6 4 0 1.4 2.6',
  'M-4-2.6h1.3l1.2 4.6h4.3l1.3-3.4h-6.2M-1 3.4h.01M2.2 3.4h.01',
  'M-3.8 2.8V-1M0 2.8V-3.4M3.8 2.8V-2',
]

/** Silueta exterior de la "V": dos planos que se juntan en el vértice (caja de 100 × 76). */
const MARK_OUTLINE = 'M0 0H29L50 38L71 0H100L58 76H42Z'
/** Red de nodos del logo, dibujada encima de la "V". */
const MARK_WEB = 'M15 5L31 30L50 22L69 30L85 5M15 5L50 22L85 5M31 30L69 30M31 30L50 62L69 30M50 22L50 62'
const MARK_NODES: readonly (readonly [number, number])[] = [
  [15, 5],
  [85, 5],
  [31, 30],
  [69, 30],
  [50, 22],
  [50, 62],
]

interface FloatingTile {
  icon: LucideIcon
  position: string
  animation: string
  delay: string
}

const FLOATING_TILES: readonly FloatingTile[] = [
  { icon: CodeXml, position: 'left-[2.5%] top-[7%]', animation: 'animate-float', delay: '-1.1s' },
  { icon: ShoppingCart, position: 'left-0 top-[27%]', animation: 'animate-float-slow', delay: '-4.2s' },
  { icon: Rocket, position: 'right-[1.5%] top-[11%]', animation: 'animate-float-slow', delay: '-2.6s' },
  { icon: Database, position: 'right-0 top-[46%]', animation: 'animate-float', delay: '-5.3s' },
  { icon: ChartColumn, position: 'right-[15%] top-[76%]', animation: 'animate-float-slow', delay: '-0.8s' },
]

/**
 * Monograma de Verona: la "V" en dos planos de cian con la red de nodos del logo.
 * Se dibuja en una caja de 100 de ancho y se escala al tamaño pedido.
 */
function VeronaMark({
  x,
  y,
  width,
  url,
  glow = false,
}: {
  x: number
  y: number
  width: number
  url: (name: string) => string
  /** Resplandor cian detrás, para el tamaño grande de la laptop. */
  glow?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${width / 100})`}>
      {glow && <path d={MARK_OUTLINE} fill={CYAN_HI} opacity="0.5" filter={url('neon')} />}
      <path d="M0 0H29L50 38V76H42Z" fill={CYAN_HI} />
      <path d="M100 0H71L50 38V76H58Z" fill={url('mark')} />
      <path d={MARK_WEB} fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      {MARK_NODES.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.6" fill="#fff" stroke={INK} strokeWidth="1.4" />
      ))}
    </g>
  )
}

/**
 * Composición del inicio: un monitor con un panel de analítica,
 * una laptop con un sitio web de Verona e iconos flotantes en cian.
 * Todo está dibujado en SVG, así que se ve nítido en cualquier tamaño.
 */
export function HeroShowcase({ className }: { className?: string }) {
  const { t } = useLanguage()
  const uid = useUid('hs')
  const [paused, setPaused] = useState(false)
  // El botón solo sale cuando ya funciona: sin JavaScript no serviría.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = (name: string) => `${uid}-${name}`
  const url = (name: string) => `url(#${uid}-${name})`

  const growStyle = (index: number): CSSProperties => ({
    transformBox: 'fill-box',
    transformOrigin: 'bottom',
    // La ilustración empieza a verse a los 200 ms (clase en Hero.tsx): las barras crecen mientras aparece.
    animationDelay: `${320 + BAR_DELAY[index]}ms`,
  })

  return (
    <div className={cn('@container relative min-w-0', className)}>
      <svg
        viewBox="0 0 720 500"
        preserveAspectRatio="xMidYMid meet"
        className="block aspect-[720/500] h-auto w-full"
        role="img"
        aria-labelledby={id('title')}
        focusable="false"
      >
        <title id={id('title')}>
          Monitor con un panel de analítica y laptop con el sitio web de Verona Digital Studio
        </title>

        <defs>
          {/* Degradados */}
          <linearGradient id={id('bezel')} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#243A5E" />
            <stop offset="0.45" stopColor="#0C1628" />
            <stop offset="1" stopColor="#05090F" />
          </linearGradient>
          <linearGradient id={id('screen')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0B1B2E" />
            <stop offset="0.55" stopColor="#07111F" />
            <stop offset="1" stopColor="#060F1B" />
          </linearGradient>
          <linearGradient id={id('cyan')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00D4FF" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id={id('bar')} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#0C8FC4" />
            <stop offset="1" stopColor="#00D4FF" />
          </linearGradient>
          <linearGradient id={id('mark')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#00D4FF" />
            <stop offset="1" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient id={id('stand')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1F375C" />
            <stop offset="1" stopColor="#0A1424" />
          </linearGradient>
          <linearGradient id={id('laptop')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2A456F" />
            <stop offset="1" stopColor="#0B1526" />
          </linearGradient>
          <linearGradient id={id('rim')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#00D4FF" stopOpacity="0.8" />
            <stop offset="1" stopColor="#00D4FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={id('rim-h')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#00D4FF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#00D4FF" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={id('glow')} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#00D4FF" stopOpacity="0.32" />
            <stop offset="1" stopColor="#00D4FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('glow-blue')} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#38BDF8" stopOpacity="0.2" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('fade')} cx="0.5" cy="0.42" r="0.6">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>

          {/* Rejilla de fondo */}
          <pattern id={id('grid')} width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0V36" fill="none" stroke="#1E3A5F" strokeOpacity="0.5" strokeWidth="1" />
          </pattern>
          <mask id={id('grid-mask')}>
            <rect width="720" height="500" fill={url('fade')} />
          </mask>

          {/* Recortes de pantalla */}
          <clipPath id={id('monitor-clip')}>
            <rect x="161" y="27" width="520" height="308" rx="10" />
          </clipPath>
          <clipPath id={id('laptop-clip')}>
            <rect x="23" y="271" width="294" height="178" rx="7" />
          </clipPath>

          <filter id={id('soft')} x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <filter id={id('neon')} x="-120%" y="-30%" width="340%" height="160%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* ── Fondo ─────────────────────────────────────────────────────────── */}
        <rect width="720" height="500" fill={url('grid')} mask={`url(#${uid}-grid-mask)`} />
        <ellipse cx="420" cy="190" rx="340" ry="210" fill={url('glow')} />
        <ellipse cx="150" cy="430" rx="250" ry="140" fill={url('glow-blue')} />

        {/* ── Monitor ───────────────────────────────────────────────────────── */}
        <ellipse cx="420" cy="402" rx="120" ry="7" fill="#000" opacity="0.5" filter={url('soft')} />

        {/* Pie */}
        <path d="M398 344h44l8 44h-56z" fill={url('stand')} stroke="#27466F" strokeWidth="1.2" />
        <rect x="318" y="386" width="204" height="12" rx="6" fill={url('stand')} stroke="#27466F" strokeWidth="1.2" />
        <rect x="330" y="388" width="180" height="1.5" rx="0.75" fill="#fff" opacity="0.1" />

        {/* Marco y pantalla */}
        <rect x="150" y="16" width="542" height="330" rx="18" fill={url('bezel')} stroke="#2A4A78" strokeWidth="1.5" />
        <rect x="161" y="27" width="520" height="308" rx="10" fill={url('screen')} />

        <g clipPath={`url(#${uid}-monitor-clip)`}>
          {/* Barra lateral */}
          <rect x="161" y="27" width="80" height="308" fill="#0B1626" />
          <line x1="241" y1="27" x2="241" y2="335" stroke={LINE} strokeOpacity="0.1" />

          {/* Marca */}
          <VeronaMark x={171} y={40} width={26} url={url} />
          <rect x="203" y="43" width="28" height="6" rx="3" fill={VALUE} />
          <rect x="203" y="53" width="18" height="4" rx="2" fill={MUTED} />
          <line x1="171" y1="70" x2="231" y2="70" stroke={LINE} strokeOpacity="0.08" />

          {/* Sección abierta */}
          <rect
            x="167"
            y="78"
            width="68"
            height="26"
            rx="8"
            fill={CYAN}
            fillOpacity="0.12"
            stroke={CYAN}
            strokeOpacity="0.4"
          />
          <rect x="177" y="84.5" width="13" height="13" rx="4" fill={CYAN} />
          <rect x="196" y="88" width="26" height="5.5" rx="2.75" fill="#E6F8FF" />

          {SIDEBAR_ROWS.map((center) => (
            <g key={center}>
              <rect x="177" y={center - 6.5} width="13" height="13" rx="4" fill={LINE} fillOpacity="0.08" />
              <rect x="196" y={center - 2.75} width="30" height="5.5" rx="2.75" fill={MUTED} />
            </g>
          ))}

          {/* Perfil */}
          <circle cx="182" cy="312" r="9" fill="#1B2B42" />
          <circle cx="182" cy="309.5" r="3" fill={MUTED} />
          <path d="M175.5 318a6.5 4.5 0 0 1 13 0z" fill={MUTED} />
          <rect x="197" y="309" width="26" height="6" rx="3" fill={MUTED} />

          {/* Encabezado */}
          <rect x="255" y="43" width="100" height="11" rx="5.5" fill={VALUE} />
          <rect x="255" y="61" width="62" height="6" rx="3" fill={MUTED} />

          <rect x="500" y="41" width="112" height="21" rx="10.5" fill={CARD} stroke={LINE} strokeOpacity="0.1" />
          <circle cx="514" cy="51.5" r="4" fill="none" stroke={MUTED} strokeWidth="1.6" />
          <line x1="517" y1="54.5" x2="519.5" y2="57" stroke={MUTED} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="526" y="49" width="44" height="5" rx="2.5" fill={FAINT} />

          <circle cx="652" cy="51.5" r="10.5" fill={CYAN} />
          <circle cx="659.5" cy="59" r="3.2" fill={GREEN} stroke={INK} strokeWidth="1.6" />

          {/* Indicadores: la tarjeta del medio es la conversión */}
          {KPI_X.map((x, index) => {
            const isConversion = index === CONVERSION_KPI
            const accent = isConversion ? GREEN : CYAN
            return (
              <g key={x}>
                <rect
                  x={x}
                  y="79"
                  width="132"
                  height="58"
                  rx="10"
                  fill={CARD}
                  stroke={isConversion ? GREEN : LINE}
                  strokeOpacity={isConversion ? 0.45 : 0.1}
                />
                <rect x={x + 12} y="90" width="50" height="5" rx="2.5" fill={MUTED} />
                <rect x={x + 12} y="101" width="58" height="13" rx="5" fill={VALUE} />
                <rect x={x + 80} y="100" width="40" height="15" rx="7.5" fill={GREEN} fillOpacity="0.16" />
                <path
                  d={`M${x + 88.5} 108.5l2.5-3 2.5 3M${x + 91} 106v5.5`}
                  fill="none"
                  stroke="#4ADE80"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x={x + 98} y="106.5" width="14" height="5" rx="2.5" fill="#86EFAC" />
                {/* Barra de avance */}
                <rect x={x + 12} y="123" width="108" height="4" rx="2" fill={LINE} fillOpacity="0.1" />
                <rect x={x + 12} y="123" width={KPI_FILL[index] * 1.08} height="4" rx="2" fill={accent} />
              </g>
            )
          })}

          {/* Gráfica de barras */}
          <rect x="255" y="149" width="276" height="96" rx="10" fill={CARD} stroke={LINE} strokeOpacity="0.1" />
          <rect x="267" y="161" width="58" height="6" rx="3" fill={TEXT} />
          <circle cx="453" cy="164" r="3.5" fill={GREEN} />
          <rect x="461" y="161.5" width="16" height="5" rx="2.5" fill={TEXT} />
          <circle cx="494" cy="164" r="3.5" fill={CYAN} />
          <rect x="502" y="161.5" width="16" height="5" rx="2.5" fill={TEXT} />
          <line x1="267" y1="197.5" x2="519" y2="197.5" stroke={LINE} strokeOpacity="0.06" />
          <line x1="267" y1="230.5" x2="519" y2="230.5" stroke={LINE} strokeOpacity="0.12" />

          {/* La última barra es la conversión: va en verde y con resplandor */}
          <path
            d={barPath(BAR_X[7], BAR_BASELINE, 17, BAR_HEIGHTS[7])}
            fill={GREEN}
            opacity="0.6"
            filter={url('neon')}
            className="animate-grow motion-reduce:animate-none"
            style={growStyle(7)}
          />
          {BAR_X.map((x, index) => (
            <path
              key={x}
              d={barPath(x, BAR_BASELINE, 17, BAR_HEIGHTS[index])}
              fill={index === BAR_X.length - 1 ? GREEN : url('bar')}
              opacity={index === BAR_X.length - 1 ? 1 : 0.72}
              className="animate-grow motion-reduce:animate-none"
              style={growStyle(index)}
            />
          ))}

          {/* Gráfica de anillo */}
          <rect x="539" y="149" width="128" height="96" rx="10" fill={CARD} stroke={LINE} strokeOpacity="0.1" />
          <circle cx="603" cy="193" r="27" fill="none" stroke={LINE} strokeOpacity="0.1" strokeWidth="10" />
          <circle
            cx="603"
            cy="193"
            r="27"
            fill="none"
            stroke={GREEN}
            strokeWidth="10"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="68 100"
            transform="rotate(-124 603 193)"
            className="animate-arc-a motion-reduce:animate-none"
          />
          <circle
            cx="603"
            cy="193"
            r="27"
            fill="none"
            stroke={CYAN}
            strokeWidth="10"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="20 100"
            strokeDashoffset="-70"
            transform="rotate(-124 603 193)"
            className="animate-arc-b motion-reduce:animate-none"
          />
          <rect x="589" y="185" width="28" height="9" rx="4.5" fill={VALUE} />
          <rect x="593" y="198" width="20" height="4" rx="2" fill={MUTED} />
          <circle cx="556" cy="233" r="3" fill={GREEN} />
          <rect x="563" y="230.5" width="20" height="5" rx="2.5" fill={TEXT} />
          <circle cx="602" cy="233" r="3" fill={CYAN} />
          <rect x="609" y="230.5" width="20" height="5" rx="2.5" fill={TEXT} />

          {/* Tabla */}
          <rect x="255" y="257" width="412" height="64" rx="10" fill={CARD} stroke={LINE} strokeOpacity="0.1" />
          <rect x="268" y="269" width="40" height="5" rx="2.5" fill={MUTED} />
          <rect x="375" y="269" width="46" height="5" rx="2.5" fill={MUTED} />
          <rect x="455" y="269" width="38" height="5" rx="2.5" fill={MUTED} />
          <rect x="566" y="269" width="36" height="5" rx="2.5" fill={MUTED} />
          <line x1="267" y1="294.5" x2="655" y2="294.5" stroke={LINE} strokeOpacity="0.08" />

          {[286, 303].map((y, index) => {
            const accent = index === 0 ? GREEN : CYAN
            return (
              <g key={y}>
                <circle cx="273" cy={y} r="5.5" fill={CYAN} opacity="0.85" />
                <rect x="284" y={y - 3} width={index === 0 ? 58 : 46} height="6" rx="3" fill="#DDE6F1" />
                <rect x="375" y={y - 3} width={index === 0 ? 52 : 58} height="6" rx="3" fill={MUTED} />
                {/* Barra de conversión */}
                <rect x="455" y={y - 2.5} width="84" height="5" rx="2.5" fill={LINE} fillOpacity="0.1" />
                <rect x="455" y={y - 2.5} width={index === 0 ? 62 : 40} height="5" rx="2.5" fill={accent} />
                <rect x="560" y={y - 7.5} width="46" height="15" rx="7.5" fill={accent} fillOpacity="0.16" />
                <circle cx="571.5" cy={y} r="2.5" fill={index === 0 ? '#4ADE80' : CYAN} />
                <rect x="578" y={y - 2.5} width="20" height="5" rx="2.5" fill={index === 0 ? '#86EFAC' : '#A5F3FC'} />
              </g>
            )
          })}
        </g>

        {/* Luz de borde del monitor */}
        <path d="M691.5 70V290" stroke={url('rim')} strokeWidth="2" strokeLinecap="round" />
        <path d="M240 16.8H560" stroke={url('rim-h')} strokeWidth="1.6" strokeLinecap="round" />

        {/* ── Laptop ────────────────────────────────────────────────────────── */}
        <ellipse cx="170" cy="475" rx="150" ry="6" fill="#000" opacity="0.5" filter={url('soft')} />

        <rect x="14" y="262" width="312" height="196" rx="13" fill={url('bezel')} stroke="#2A4A78" strokeWidth="1.5" />
        <rect x="23" y="271" width="294" height="178" rx="7" fill={url('screen')} />
        <circle cx="170" cy="266.5" r="1.6" fill="#3D6EA6" opacity="0.8" />

        <g clipPath={`url(#${uid}-laptop-clip)`}>
          {/* Menú del sitio */}
          <VeronaMark x={33} y={276.5} width={17} url={url} />
          <rect x="55" y="279.5" width="32" height="7" rx="3.5" fill={VALUE} />
          {[196, 216, 236].map((x) => (
            <rect key={x} x={x} y="280.5" width="12" height="5" rx="2.5" fill={FAINT} />
          ))}
          <rect x="265" y="275.5" width="41" height="15" rx="7.5" fill={GREEN} />
          <path
            d="M275.5 280A3 3 0 0 1 277.62 285.12L272.4 286.3L272.68 281.97A3 3 0 0 1 275.5 280Z"
            fill="none"
            stroke={INK}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <rect x="279" y="280.5" width="21" height="5" rx="2.5" fill={INK} fillOpacity="0.85" />
          <line x1="23" y1="294.5" x2="317" y2="294.5" stroke={LINE} strokeOpacity="0.1" />

          {/* Portada */}
          <circle cx="254" cy="340" r="52" fill={url('glow')} />
          <VeronaMark x={212} y={308} width={84} url={url} glow />
          <rect x="33" y="306" width="46" height="10" rx="5" fill={CYAN} fillOpacity="0.14" />
          <circle cx="40" cy="311" r="2.2" fill={CYAN} />
          <rect x="46" y="308.5" width="27" height="5" rx="2.5" fill="#A5F3FC" />
          <rect x="33" y="323" width="122" height="9" rx="4.5" fill="#fff" />
          <rect x="33" y="336" width="100" height="9" rx="4.5" fill={url('cyan')} />
          <rect x="33" y="351" width="112" height="5" rx="2.5" fill={MUTED} />

          {/* Llamadas a la acción */}
          <rect x="33" y="363" width="50" height="16" rx="8" fill={GREEN} />
          <path
            d="M40.5 368A3 3 0 0 1 42.62 373.12L37.4 374.3L38.68 369.97A3 3 0 0 1 40.5 368Z"
            fill="none"
            stroke={INK}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <rect x="46" y="369.5" width="30" height="5" rx="2.5" fill={INK} fillOpacity="0.85" />
          <rect
            x="88"
            y="363"
            width="42"
            height="16"
            rx="8"
            fill={LINE}
            fillOpacity="0.04"
            stroke={CYAN}
            strokeOpacity="0.55"
          />
          <rect x="97" y="369.5" width="24" height="5" rx="2.5" fill="#A5F3FC" />

          {/* Tarjetas de servicios */}
          {LAPTOP_CARD_X.map((x, index) => (
            <g key={x}>
              <rect x={x} y="390" width="86" height="48" rx="8" fill={CARD} stroke={LINE} strokeOpacity="0.12" />
              <rect x={x + 8} y="397" width="13" height="13" rx="4" fill={CYAN} fillOpacity="0.14" />
              <path
                d={LAPTOP_ICONS[index]}
                transform={`translate(${x + 14.5} 403.5)`}
                fill="none"
                stroke={CYAN}
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x={x + 8} y="416" width="44" height="5" rx="2.5" fill={TEXT} />
              <rect x={x + 8} y="425" width="30" height="4" rx="2" fill={MUTED} />
            </g>
          ))}
        </g>

        {/* Base de la laptop */}
        <path
          d="M11 458h318a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6v-2a6 6 0 0 1 6-6z"
          fill={url('laptop')}
          stroke="#27466F"
          strokeWidth="1.2"
        />
        <rect x="140" y="458.5" width="60" height="4" rx="2" fill="#05090F" opacity="0.9" />
        <path d="M60 262.8H280" stroke={url('rim-h')} strokeWidth="1.6" strokeLinecap="round" />
      </svg>

      {/* ── Iconos flotantes ────────────────────────────────────────────────── */}
      {FLOATING_TILES.map(({ icon: Icon, position, animation, delay }) => (
        <div
          key={position}
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute aspect-square w-[clamp(46px,13cqw,82px)]',
            position,
            animation,
          )}
          style={{ animationDelay: delay, animationPlayState: paused ? 'paused' : undefined }}
        >
          <div className="absolute inset-1 rounded-2xl bg-electric-400/30 blur-lg" />
          <div className="relative grid size-full place-items-center rounded-2xl border border-electric-400/35 bg-navy-800/75 text-electric-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md">
            <Icon className="size-[46%]" strokeWidth={1.6} />
          </div>
        </div>
      ))}

      {/* Los iconos se mueven sin parar: quien lo necesite puede detenerlos (WCAG 2.2.2). */}
      {ready ? (
        <button
          type="button"
          aria-label={paused ? t.hero.playMotion : t.hero.pauseMotion}
          title={paused ? t.hero.playMotion : t.hero.pauseMotion}
          onClick={() => setPaused((value) => !value)}
          className="absolute bottom-0 right-3 grid size-9 cursor-pointer place-items-center rounded-full border border-white/20 bg-navy-900/80 text-slate-300 outline-none transition-colors duration-200 hover:border-white/35 hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400 motion-reduce:hidden"
        >
          {paused ? (
            <Play className="size-4" aria-hidden="true" />
          ) : (
            <Pause className="size-4" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  )
}
