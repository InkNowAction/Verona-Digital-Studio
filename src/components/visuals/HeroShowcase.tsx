import type { CSSProperties } from 'react'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'
import { useUid } from '../../lib/ui'
import logoFijo from '../Logo/logo-mark-256.webp'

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

/**
 * Colores de la ilustración. Los valores están en src/index.css (--il-*), junto al resto de la paleta.
 * ACTION es el color de los botones de contacto: aquí también se usa solo en ellos.
 */
const FRAME = 'var(--il-frame)'
const FRAME_LINE = 'var(--il-frame-line)'
const SCREEN = 'var(--il-screen)'
const SIDEBAR = 'var(--il-sidebar)'
const CARD = 'var(--il-card)'
const LINE = 'var(--il-line)'
const VALUE = 'var(--il-strong)'
const TEXT = 'var(--il-text)'
const MUTED = 'var(--il-muted)'
const MAIN = 'var(--il-main)'
const ALT = 'var(--il-alt)'
const ACTION = 'var(--c-action)'
const ON_ACTION = 'var(--c-on-action)'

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

/** Logo real de Verona en un cuadro, recortado para mostrar solo la "V" (el archivo trae el nombre debajo). */
function LogoTile({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="70 38 116 116">
      <image href={logoFijo} width="256" height="256" />
    </svg>
  )
}

/**
 * Composición del inicio: un monitor con un panel de analítica y una laptop con un sitio web de Verona.
 * Todo está dibujado en SVG, así que se ve nítido en cualquier tamaño.
 */
export function HeroShowcase({ className }: { className?: string }) {
  const { t } = useLanguage()
  const uid = useUid('hs')
  const id = (name: string) => `${uid}-${name}`

  const growStyle = (index: number): CSSProperties => ({
    transformBox: 'fill-box',
    transformOrigin: 'bottom',
    // La ilustración empieza a verse a los 200 ms (clase en Hero.tsx): las barras crecen mientras aparece.
    animationDelay: `${320 + BAR_DELAY[index]}ms`,
  })

  return (
    <div className={cn('min-w-0', className)}>
      <svg
        viewBox="0 0 720 500"
        preserveAspectRatio="xMidYMid meet"
        className="block aspect-[720/500] h-auto w-full"
        role="img"
        aria-labelledby={id('title')}
        focusable="false"
      >
        <title id={id('title')}>
          {t.hero.showcase}
        </title>

        <defs>
          {/* Recortes de pantalla */}
          <clipPath id={id('monitor-clip')}>
            <rect x="161" y="27" width="520" height="308" rx="10" />
          </clipPath>
          <clipPath id={id('laptop-clip')}>
            <rect x="23" y="271" width="294" height="178" rx="7" />
          </clipPath>

        </defs>

        {/* ── Monitor ───────────────────────────────────────────────────────── */}
        {/* Pie */}
        <path d="M398 344h44l8 44h-56z" fill={FRAME} stroke={FRAME_LINE} strokeWidth="1.2" />
        <rect x="318" y="386" width="204" height="12" rx="6" fill={FRAME} stroke={FRAME_LINE} strokeWidth="1.2" />

        {/* Marco y pantalla */}
        <rect x="150" y="16" width="542" height="330" rx="18" fill={FRAME} stroke={FRAME_LINE} strokeWidth="1.5" />
        <rect x="161" y="27" width="520" height="308" rx="10" fill={SCREEN} />

        <g clipPath={`url(#${uid}-monitor-clip)`}>
          {/* Barra lateral */}
          <rect x="161" y="27" width="80" height="308" fill={SIDEBAR} />
          <line x1="241" y1="27" x2="241" y2="335" stroke={LINE} strokeOpacity="0.1" />

          {/* Marca */}
          <LogoTile x={171} y={38} size={24} />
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
            fill={MAIN}
            fillOpacity="0.12"
            stroke={MAIN}
            strokeOpacity="0.4"
          />
          <rect x="177" y="84.5" width="13" height="13" rx="4" fill={MAIN} />
          <rect x="196" y="88" width="26" height="5.5" rx="2.75" fill={VALUE} />

          {SIDEBAR_ROWS.map((center) => (
            <g key={center}>
              <rect x="177" y={center - 6.5} width="13" height="13" rx="4" fill={LINE} fillOpacity="0.08" />
              <rect x="196" y={center - 2.75} width="30" height="5.5" rx="2.75" fill={MUTED} />
            </g>
          ))}

          {/* Perfil */}
          <circle cx="182" cy="312" r="9" fill={LINE} fillOpacity="0.12" />
          <circle cx="182" cy="309.5" r="3" fill={MUTED} />
          <path d="M175.5 318a6.5 4.5 0 0 1 13 0z" fill={MUTED} />
          <rect x="197" y="309" width="26" height="6" rx="3" fill={MUTED} />

          {/* Encabezado */}
          <rect x="255" y="43" width="100" height="11" rx="5.5" fill={VALUE} />
          <rect x="255" y="61" width="62" height="6" rx="3" fill={MUTED} />

          <rect x="500" y="41" width="112" height="21" rx="10.5" fill={CARD} stroke={LINE} strokeOpacity="0.1" />
          <circle cx="514" cy="51.5" r="4" fill="none" stroke={MUTED} strokeWidth="1.6" />
          <line x1="517" y1="54.5" x2="519.5" y2="57" stroke={MUTED} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="526" y="49" width="44" height="5" rx="2.5" fill={MUTED} />

          <circle cx="652" cy="51.5" r="10.5" fill={MAIN} />
          <circle cx="659.5" cy="59" r="3.2" fill={MAIN} stroke={SCREEN} strokeWidth="1.6" />

          {/* Indicadores: la tarjeta del medio es la conversión */}
          {KPI_X.map((x, index) => {
            const isConversion = index === CONVERSION_KPI
            const accent = isConversion ? MAIN : ALT
            return (
              <g key={x}>
                <rect
                  x={x}
                  y="79"
                  width="132"
                  height="58"
                  rx="10"
                  fill={CARD}
                  stroke={isConversion ? MAIN : LINE}
                  strokeOpacity={isConversion ? 1 : 0.14}
                />
                <rect x={x + 12} y="90" width="50" height="5" rx="2.5" fill={MUTED} />
                <rect x={x + 12} y="101" width="58" height="13" rx="5" fill={VALUE} />
                <rect x={x + 80} y="100" width="40" height="15" rx="7.5" fill={ALT} fillOpacity="0.45" />
                <path
                  d={`M${x + 88.5} 108.5l2.5-3 2.5 3M${x + 91} 106v5.5`}
                  fill="none"
                  stroke={VALUE}
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x={x + 98} y="106.5" width="14" height="5" rx="2.5" fill={VALUE} />
                {/* Barra de avance */}
                <rect x={x + 12} y="123" width="108" height="4" rx="2" fill={LINE} fillOpacity="0.1" />
                <rect x={x + 12} y="123" width={KPI_FILL[index] * 1.08} height="4" rx="2" fill={accent} />
              </g>
            )
          })}

          {/* Gráfica de barras */}
          <rect x="255" y="149" width="276" height="96" rx="10" fill={CARD} stroke={LINE} strokeOpacity="0.1" />
          <rect x="267" y="161" width="58" height="6" rx="3" fill={TEXT} />
          <circle cx="453" cy="164" r="3.5" fill={MAIN} />
          <rect x="461" y="161.5" width="16" height="5" rx="2.5" fill={TEXT} />
          <circle cx="494" cy="164" r="3.5" fill={MAIN} />
          <rect x="502" y="161.5" width="16" height="5" rx="2.5" fill={TEXT} />
          <line x1="267" y1="197.5" x2="519" y2="197.5" stroke={LINE} strokeOpacity="0.06" />
          <line x1="267" y1="230.5" x2="519" y2="230.5" stroke={LINE} strokeOpacity="0.12" />

          {BAR_X.map((x, index) => (
            <path
              key={x}
              d={barPath(x, BAR_BASELINE, 17, BAR_HEIGHTS[index])}
              fill={index === BAR_X.length - 1 ? MAIN : ALT}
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
            stroke={MAIN}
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
            stroke={ALT}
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
          <circle cx="556" cy="233" r="3" fill={MAIN} />
          <rect x="563" y="230.5" width="20" height="5" rx="2.5" fill={TEXT} />
          <circle cx="602" cy="233" r="3" fill={MAIN} />
          <rect x="609" y="230.5" width="20" height="5" rx="2.5" fill={TEXT} />

          {/* Tabla */}
          <rect x="255" y="257" width="412" height="64" rx="10" fill={CARD} stroke={LINE} strokeOpacity="0.1" />
          <rect x="268" y="269" width="40" height="5" rx="2.5" fill={MUTED} />
          <rect x="375" y="269" width="46" height="5" rx="2.5" fill={MUTED} />
          <rect x="455" y="269" width="38" height="5" rx="2.5" fill={MUTED} />
          <rect x="566" y="269" width="36" height="5" rx="2.5" fill={MUTED} />
          <line x1="267" y1="294.5" x2="655" y2="294.5" stroke={LINE} strokeOpacity="0.08" />

          {[286, 303].map((y, index) => {
            const accent = index === 0 ? MAIN : ALT
            return (
              <g key={y}>
                <circle cx="273" cy={y} r="5.5" fill={MAIN} opacity="0.85" />
                <rect x="284" y={y - 3} width={index === 0 ? 58 : 46} height="6" rx="3" fill={TEXT} />
                <rect x="375" y={y - 3} width={index === 0 ? 52 : 58} height="6" rx="3" fill={MUTED} />
                {/* Barra de conversión */}
                <rect x="455" y={y - 2.5} width="84" height="5" rx="2.5" fill={LINE} fillOpacity="0.1" />
                <rect x="455" y={y - 2.5} width={index === 0 ? 62 : 40} height="5" rx="2.5" fill={accent} />
                <rect x="560" y={y - 7.5} width="46" height="15" rx="7.5" fill={ALT} fillOpacity="0.45" />
                <circle cx="571.5" cy={y} r="2.5" fill={VALUE} />
                <rect x="578" y={y - 2.5} width="20" height="5" rx="2.5" fill={VALUE} />
              </g>
            )
          })}
        </g>


        {/* ── Laptop ────────────────────────────────────────────────────────── */}
        <rect x="14" y="262" width="312" height="196" rx="13" fill={FRAME} stroke={FRAME_LINE} strokeWidth="1.5" />
        <rect x="23" y="271" width="294" height="178" rx="7" fill={SCREEN} />

        <g clipPath={`url(#${uid}-laptop-clip)`}>
          {/* Menú del sitio */}
          <LogoTile x={33} y={275.5} size={15} />
          <rect x="55" y="279.5" width="32" height="7" rx="3.5" fill={VALUE} />
          {[196, 216, 236].map((x) => (
            <rect key={x} x={x} y="280.5" width="12" height="5" rx="2.5" fill={MUTED} />
          ))}
          <rect x="265" y="275.5" width="41" height="15" rx="7.5" fill={ACTION} />
          <path
            d="M275.5 280A3 3 0 0 1 277.62 285.12L272.4 286.3L272.68 281.97A3 3 0 0 1 275.5 280Z"
            fill="none"
            stroke={ON_ACTION}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <rect x="279" y="280.5" width="21" height="5" rx="2.5" fill={ON_ACTION} />
          <line x1="23" y1="294.5" x2="317" y2="294.5" stroke={LINE} strokeOpacity="0.1" />

          {/* Portada */}
          <LogoTile x={216} y={302} size={78} />
          <rect x="33" y="306" width="46" height="10" rx="5" fill={MAIN} fillOpacity="0.14" />
          <circle cx="40" cy="311" r="2.2" fill={MAIN} />
          <rect x="46" y="308.5" width="27" height="5" rx="2.5" fill={VALUE} />
          <rect x="33" y="323" width="122" height="9" rx="4.5" fill={VALUE} />
          <rect x="33" y="336" width="100" height="9" rx="4.5" fill={VALUE} />
          <rect x="33" y="351" width="112" height="5" rx="2.5" fill={MUTED} />

          {/* Llamadas a la acción */}
          <rect x="33" y="363" width="50" height="16" rx="8" fill={ACTION} />
          <path
            d="M40.5 368A3 3 0 0 1 42.62 373.12L37.4 374.3L38.68 369.97A3 3 0 0 1 40.5 368Z"
            fill="none"
            stroke={ON_ACTION}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <rect x="46" y="369.5" width="30" height="5" rx="2.5" fill={ON_ACTION} />
          <rect
            x="88"
            y="363"
            width="42"
            height="16"
            rx="8"
            fill={LINE}
            fillOpacity="0.04"
            stroke={VALUE}
            strokeOpacity="0.5"
          />
          <rect x="97" y="369.5" width="24" height="5" rx="2.5" fill={VALUE} />

          {/* Tarjetas de servicios */}
          {LAPTOP_CARD_X.map((x, index) => (
            <g key={x}>
              <rect x={x} y="390" width="86" height="48" rx="8" fill={CARD} stroke={LINE} strokeOpacity="0.12" />
              <rect x={x + 8} y="397" width="13" height="13" rx="4" fill={MAIN} fillOpacity="0.14" />
              <path
                d={LAPTOP_ICONS[index]}
                transform={`translate(${x + 14.5} 403.5)`}
                fill="none"
                stroke={MAIN}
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
          fill={FRAME}
          stroke={FRAME_LINE}
          strokeWidth="1.2"
        />
        <rect x="140" y="458.5" width="60" height="4" rx="2" fill={FRAME_LINE} />
      </svg>

    </div>
  )
}
