import type { CSSProperties } from 'react'
import {
  ChartColumn,
  CodeXml,
  Database,
  Rocket,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react'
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

const SIDEBAR_ROWS = [110, 136, 162, 188]
const KPI_X = [255, 395, 535]

const PRODUCT_X = [33, 127, 221]
const PRODUCT_Y = [357, 421]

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
 * Composición del inicio: un monitor con un panel de gestión,
 * una laptop con una tienda online e iconos flotantes en cian.
 * Todo está dibujado en SVG, así que se ve nítido en cualquier tamaño.
 */
export function HeroShowcase({ className }: { className?: string }) {
  const uid = useUid('hs')
  const id = (name: string) => `${uid}-${name}`
  const url = (name: string) => `url(#${uid}-${name})`

  const growStyle = (index: number): CSSProperties => ({
    transformBox: 'fill-box',
    transformOrigin: 'bottom',
    animationDelay: `${320 + index * 70}ms`,
  })

  return (
    <div className={cn('@container relative', className)}>
      <svg
        viewBox="0 0 720 500"
        className="block h-auto w-full"
        role="img"
        aria-labelledby={id('title')}
        focusable="false"
      >
        <title id={id('title')}>
          Monitor con un panel de gestión y laptop con una tienda online
        </title>

        <defs>
          {/* Degradados */}
          <linearGradient id={id('bezel')} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#243A5E" />
            <stop offset="0.45" stopColor="#0C1628" />
            <stop offset="1" stopColor="#05090F" />
          </linearGradient>
          <linearGradient id={id('screen')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0E2344" />
            <stop offset="0.55" stopColor="#081426" />
            <stop offset="1" stopColor="#060E1C" />
          </linearGradient>
          <linearGradient id={id('cyan')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00D4FF" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id={id('bar')} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#0C8FC4" />
            <stop offset="1" stopColor="#00D4FF" />
          </linearGradient>
          <linearGradient id={id('banner')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#00D4FF" stopOpacity="0.3" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0.05" />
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
          <rect x="161" y="27" width="80" height="308" fill="#0A1930" />
          <line x1="241" y1="27" x2="241" y2="335" stroke="#1E3A5F" strokeWidth="1" />

          <rect x="173" y="44" width="17" height="17" rx="5" fill={url('cyan')} />
          <rect x="197" y="49" width="32" height="7" rx="3.5" fill="#CBD5E1" />

          <rect x="167" y="71" width="68" height="26" rx="8" fill="#00D4FF" opacity="0.14" />
          <rect x="176" y="77" width="14" height="14" rx="4" fill="#00D4FF" />
          <rect x="197" y="81" width="28" height="6" rx="3" fill="#E6F8FF" />

          {SIDEBAR_ROWS.map((center) => (
            <g key={center}>
              <rect x="176" y={center - 7} width="14" height="14" rx="4" fill="#33527C" />
              <rect x="197" y={center - 3} width="28" height="6" rx="3" fill="#6E88A9" />
            </g>
          ))}

          <circle cx="182" cy="312" r="9" fill={url('cyan')} opacity="0.85" />
          <rect x="197" y="309" width="26" height="6" rx="3" fill="#8FA6C2" />

          {/* Encabezado */}
          <rect x="255" y="43" width="100" height="11" rx="5.5" fill="#EAF0F8" />
          <rect x="255" y="61" width="62" height="6" rx="3" fill="#5E7799" />

          <rect x="500" y="41" width="112" height="21" rx="10.5" fill="#0A182B" stroke="#1E3A5F" strokeWidth="1" />
          <circle cx="514" cy="51.5" r="4" fill="none" stroke="#7E96B5" strokeWidth="1.6" />
          <rect x="526" y="49" width="44" height="5" rx="2.5" fill="#4B668A" />

          <circle cx="652" cy="51.5" r="10.5" fill={url('cyan')} />
          <circle cx="659.5" cy="59" r="3.2" fill="#25D366" stroke="#07111F" strokeWidth="1.6" />

          {/* Indicadores */}
          {KPI_X.map((x) => (
            <g key={x}>
              <rect x={x} y="79" width="132" height="58" rx="10" fill="#0F2240" stroke="#1E3A5F" strokeWidth="1" />
              <rect x={x + 12} y="92" width="50" height="5" rx="2.5" fill="#6B84A6" />
              <rect x={x + 12} y="105" width="74" height="13" rx="5" fill="#F4F8FD" />
              <rect x={x + 86} y="104" width="34" height="14" rx="7" fill="#25D366" opacity="0.18" />
              <circle cx={x + 95.5} cy="111" r="2.5" fill="#4ADE80" />
              <rect x={x + 102} y="108.5" width="12" height="5" rx="2.5" fill="#86EFAC" />
            </g>
          ))}

          {/* Gráfica de barras */}
          <rect x="255" y="149" width="276" height="96" rx="10" fill="#0F2240" stroke="#1E3A5F" strokeWidth="1" />
          <rect x="267" y="161" width="58" height="6" rx="3" fill="#C9D6E6" />
          <circle cx="494" cy="164" r="3.5" fill="#00D4FF" />
          <rect x="502" y="161.5" width="16" height="5" rx="2.5" fill="#6B84A6" />
          <line x1="267" y1="230.5" x2="519" y2="230.5" stroke="#1E3A5F" strokeWidth="1" />

          <path
            d={barPath(BAR_X[7], BAR_BASELINE, 17, BAR_HEIGHTS[7])}
            fill="#00D4FF"
            opacity="0.55"
            filter={url('neon')}
            className="animate-grow motion-reduce:animate-none"
            style={growStyle(7)}
          />
          {BAR_X.map((x, index) => (
            <path
              key={x}
              d={barPath(x, BAR_BASELINE, 17, BAR_HEIGHTS[index])}
              fill={url('bar')}
              opacity={index === BAR_X.length - 1 ? 1 : 0.88}
              className="animate-grow motion-reduce:animate-none"
              style={growStyle(index)}
            />
          ))}

          {/* Gráfica de anillo */}
          <rect x="539" y="149" width="128" height="96" rx="10" fill="#0F2240" stroke="#1E3A5F" strokeWidth="1" />
          <circle cx="603" cy="193" r="27" fill="none" stroke="#1E3A5F" strokeWidth="10" />
          <circle
            cx="603"
            cy="193"
            r="27"
            fill="none"
            stroke="#00D4FF"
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
            stroke="#38BDF8"
            strokeWidth="10"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="20 100"
            strokeDashoffset="-70"
            transform="rotate(-124 603 193)"
            className="animate-arc-b motion-reduce:animate-none"
          />
          <circle cx="556" cy="233" r="3" fill="#00D4FF" />
          <rect x="563" y="230.5" width="20" height="5" rx="2.5" fill="#8FA6C2" />
          <circle cx="602" cy="233" r="3" fill="#38BDF8" />
          <rect x="609" y="230.5" width="20" height="5" rx="2.5" fill="#8FA6C2" />

          {/* Tabla */}
          <rect x="255" y="257" width="412" height="64" rx="10" fill="#0F2240" stroke="#1E3A5F" strokeWidth="1" />
          <rect x="268" y="269" width="40" height="5" rx="2.5" fill="#5E7799" />
          <rect x="375" y="269" width="46" height="5" rx="2.5" fill="#5E7799" />
          <rect x="455" y="269" width="38" height="5" rx="2.5" fill="#5E7799" />
          <rect x="566" y="269" width="36" height="5" rx="2.5" fill="#5E7799" />

          <circle cx="273" cy="286" r="5.5" fill={url('cyan')} opacity="0.85" />
          <rect x="284" y="283" width="58" height="6" rx="3" fill="#D5DFEC" />
          <rect x="375" y="283" width="52" height="6" rx="3" fill="#8FA6C2" />
          <rect x="455" y="283" width="40" height="6" rx="3" fill="#8FA6C2" />
          <rect x="560" y="278.5" width="46" height="15" rx="7.5" fill="#25D366" opacity="0.18" />
          <circle cx="571.5" cy="286" r="2.5" fill="#4ADE80" />
          <rect x="578" y="283.5" width="20" height="5" rx="2.5" fill="#86EFAC" />

          <circle cx="273" cy="303" r="5.5" fill={url('cyan')} opacity="0.85" />
          <rect x="284" y="300" width="46" height="6" rx="3" fill="#D5DFEC" />
          <rect x="375" y="300" width="58" height="6" rx="3" fill="#8FA6C2" />
          <rect x="455" y="300" width="34" height="6" rx="3" fill="#8FA6C2" />
          <rect x="560" y="295.5" width="46" height="15" rx="7.5" fill="#00D4FF" opacity="0.16" />
          <circle cx="571.5" cy="303" r="2.5" fill="#00D4FF" />
          <rect x="578" y="300.5" width="20" height="5" rx="2.5" fill="#A5F3FC" />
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
          {/* Menú de la tienda */}
          <rect x="33" y="279" width="34" height="7" rx="3.5" fill="#EAF0F8" />
          {[190, 210, 230].map((x) => (
            <rect key={x} x={x} y="280" width="13" height="5" rx="2.5" fill="#6E88A9" />
          ))}
          <rect x="268" y="276" width="38" height="14" rx="7" fill="#25D366" opacity="0.2" />
          <path
            d="M273.5 279h2l1.6 7h8l1.6-5h-10"
            fill="none"
            stroke="#4ADE80"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="278" cy="288.3" r="1.1" fill="#4ADE80" />
          <circle cx="284" cy="288.3" r="1.1" fill="#4ADE80" />
          <line x1="23" y1="294.5" x2="317" y2="294.5" stroke="#1E3A5F" strokeWidth="1" />

          {/* Banner */}
          <rect x="33" y="303" width="274" height="44" rx="8" fill={url('banner')} />
          <circle cx="246" cy="311" r="22" fill="#00D4FF" opacity="0.12" />
          <circle cx="292" cy="344" r="30" fill="#38BDF8" opacity="0.1" />
          <rect x="43" y="312" width="86" height="8" rx="4" fill="#FFFFFF" />
          <rect x="43" y="326" width="116" height="5" rx="2.5" fill="#B9CBDD" />
          <rect x="262" y="317" width="35" height="14" rx="7" fill="#00D4FF" />

          {/* Productos */}
          {PRODUCT_Y.map((y, row) =>
            PRODUCT_X.map((x, column) => (
              <g key={`${row}-${column}`}>
                <rect x={x} y={y} width="86" height="56" rx="8" fill="#0F2240" stroke="#1E3A5F" strokeWidth="1" />
                <rect
                  x={x + 5}
                  y={y + 5}
                  width="76"
                  height="28"
                  rx="5"
                  fill="#38BDF8"
                  opacity={0.14 + column * 0.08 + row * 0.05}
                />
                <ellipse cx={x + 43} cy={y + 15} rx="26" ry="7" fill="#fff" opacity="0.14" />
                <rect x={x + 7} y={y + 38} width="42" height="5" rx="2.5" fill="#D5DFEC" />
                <rect x={x + 7} y={y + 46} width="26" height="6" rx="3" fill="#00D4FF" />
                <circle cx={x + 75} cy={y + 50} r="6.5" fill="#25D366" />
                <path
                  d={`M${x + 72} ${y + 50}h6M${x + 75} ${y + 47}v6`}
                  stroke="#06131F"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            )),
          )}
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
          style={{ animationDelay: delay }}
        >
          <div className="absolute inset-1 rounded-2xl bg-electric-400/30 blur-lg" />
          <div className="relative grid size-full place-items-center rounded-2xl border border-electric-400/35 bg-navy-800/75 text-electric-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md">
            <Icon className="size-[46%]" strokeWidth={1.6} />
          </div>
        </div>
      ))}
    </div>
  )
}
