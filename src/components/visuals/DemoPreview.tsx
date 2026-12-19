import type { ReactElement } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  CalendarDays,
  Car,
  Camera,
  Cake,
  Church,
  Coffee,
  ConciergeBell,
  Dog,
  Dumbbell,
  GraduationCap,
  HardHat,
  HeartPulse,
  House,
  KeyRound,
  Laptop,
  Leaf,
  Pizza,
  Scale,
  Scissors,
  ShoppingBag,
  SprayCan,
  Stethoscope,
  Store,
  Truck,
  Utensils,
  Wallet,
  Wrench,
} from 'lucide-react'
import type { DemoIcon, DemoLayout } from '../../data/demos'
import { useUid } from '../../lib/ui'

/** Icono que representa cada giro de negocio (valores del campo "icon" en demos.ts). */
export const DEMO_ICON_MAP: Record<DemoIcon, LucideIcon> = {
  taller: Wrench,
  belleza: Scissors,
  comida: Utensils,
  restaurante: ConciergeBell,
  pizza: Pizza,
  cafe: Coffee,
  pasteleria: Cake,
  super: ShoppingBag,
  tienda: Store,
  salud: HeartPulse,
  clinica: Stethoscope,
  abogado: Scale,
  inmuebles: KeyRound,
  construccion: HardHat,
  transporte: Truck,
  autos: Car,
  educacion: GraduationCap,
  gimnasio: Dumbbell,
  mascotas: Dog,
  iglesia: Church,
  fotos: Camera,
  tecnologia: Laptop,
  limpieza: SprayCan,
  jardin: Leaf,
  eventos: CalendarDays,
  finanzas: Wallet,
  hogar: House,
  generico: Store,
}

/* Paleta de las vistas previas (neutros) */
const PAGE = '#0A1930'
const NAV = '#0D1F3A'
const CARD = '#0F2240'
const LINE = '#1E3A5F'
const TEXT = '#F1F5FA'
const TEXT_SOFT = '#9FB2C9'
const TEXT_DIM = '#5F7897'
const GREEN = '#25D366'

/** Barra de texto simulada. */
function Bar({
  x,
  y,
  w,
  h,
  fill,
}: {
  x: number
  y: number
  w: number
  h: number
  fill: string
}) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
}

interface PreviewContext {
  accent: string
  Icon: LucideIcon
  imageFill: string
}

/** Menú superior común a todas las plantillas. */
function Nav({ accent }: { accent: string }) {
  return (
    <>
      <rect width="320" height="26" fill={NAV} />
      <rect x="14" y="9" width="8" height="8" rx="2.5" fill={accent} />
      <Bar x={26} y={11.5} w={22} h={4.5} fill={TEXT} />
      {[176, 196, 216].map((x) => (
        <Bar key={x} x={x} y={11} w={13} h={4} fill={TEXT_DIM} />
      ))}
      <rect x="272" y="7" width="34" height="13" rx="6.5" fill={accent} />
      <line x1="0" y1="26" x2="320" y2="26" stroke={LINE} strokeWidth="1" />
    </>
  )
}

/** Plantilla "tienda": catálogo de productos. */
function TiendaLayout({ accent, Icon, imageFill }: PreviewContext) {
  return (
    <>
      <rect x="14" y="36" width="292" height="50" rx="7" fill={accent} opacity="0.13" />
      <rect x="14" y="36" width="292" height="50" rx="7" fill="none" stroke={accent} strokeOpacity="0.35" />
      <Bar x={24} y={46} w={104} h={9} fill={TEXT} />
      <Bar x={24} y={61} w={134} h={5} fill={TEXT_SOFT} />
      <rect x="24" y="71" width="44" height="11" rx="5.5" fill={accent} />
      <Icon x={252} y={39} width={42} height={42} color={accent} strokeWidth={1.5} opacity={0.75} />

      <Bar x={14} y={96} w={64} h={7} fill={TEXT} />
      <Bar x={262} y={99} w={44} h={4} fill={TEXT_DIM} />

      {[14, 88, 162, 236].map((x, index) => (
        <g key={x}>
          <rect x={x} y={110} width={68} height={80} rx="7" fill={CARD} stroke={LINE} strokeWidth="1" />
          <rect x={x + 4} y={114} width={60} height={32} rx="5" fill={imageFill} />
          <circle cx={x + 34} cy={124} r={8} fill="#fff" opacity={0.16 + index * 0.03} />
          <Bar x={x + 6} y={151} w={36} h={5} fill={TEXT} />
          <Bar x={x + 6} y={160} w={48} h={4} fill={TEXT_DIM} />
          <rect x={x + 6} y={172} width={24} height={6} rx={3} fill={accent} />
          <rect x={x + 42} y={171} width={20} height={9} rx="4.5" fill={GREEN} />
        </g>
      ))}
    </>
  )
}

/** Plantilla "citas": reserva de citas o turnos. */
function CitasLayout({ accent, Icon, imageFill }: PreviewContext) {
  return (
    <>
      <rect x="14" y="36" width="292" height="50" rx="7" fill={CARD} stroke={LINE} strokeWidth="1" />
      <Bar x={24} y={45} w={92} h={9} fill={TEXT} />
      <Bar x={24} y={60} w={118} h={5} fill={TEXT_SOFT} />
      <rect x="24" y={70} width={44} height={11} rx="5.5" fill={accent} />
      <rect x="196" y="41" width="104" height="40" rx="5" fill={imageFill} />
      <Icon x={230} y={43} width={36} height={36} color={accent} strokeWidth={1.5} opacity={0.8} />

      {[14, 112, 210].map((x) => (
        <g key={x}>
          <rect x={x} y={94} width={92} height={15} rx="7.5" fill={accent} opacity="0.13" />
          <rect x={x} y={94} width={92} height={15} rx="7.5" fill="none" stroke={accent} strokeOpacity="0.35" />
          <circle cx={x + 11} cy={101.5} r={3} fill={accent} />
          <Bar x={x + 20} y={99.5} w={44} h={4} fill={TEXT_SOFT} />
        </g>
      ))}

      <rect x="14" y="116" width="292" height="74" rx="7" fill={CARD} stroke={LINE} strokeWidth="1" />
      <Bar x={24} y={125} w={48} h={5} fill={TEXT_SOFT} />
      {[0, 1, 2, 3, 4, 5, 6].map((day) => {
        const x = 24 + day * 38
        const selected = day === 2
        return (
          <g key={day}>
            <rect
              x={x}
              y={134}
              width={30}
              height={24}
              rx="5"
              fill={selected ? accent : PAGE}
              fillOpacity={selected ? 0.32 : 1}
              stroke={selected ? accent : LINE}
              strokeWidth="1"
            />
            <Bar x={x + 9} y={141} w={12} h={3} fill={selected ? '#fff' : TEXT_SOFT} />
            <Bar x={x + 7} y={147.5} w={16} h={3} fill={selected ? '#fff' : TEXT_DIM} />
          </g>
        )
      })}
      {[0, 1, 2, 3].map((slot) => {
        const x = 24 + slot * 54
        const selected = slot === 1
        return (
          <rect
            key={slot}
            x={x}
            y={163}
            width={44}
            height={10}
            rx="5"
            fill={selected ? accent : PAGE}
            fillOpacity={selected ? 0.32 : 1}
            stroke={selected ? accent : LINE}
            strokeWidth="1"
          />
        )
      })}
      <rect x="246" y="160" width="50" height="15" rx="7.5" fill={GREEN} />
    </>
  )
}

/** Plantilla "servicios": página de servicios profesionales. */
function ServiciosLayout({ accent, imageFill }: PreviewContext) {
  return (
    <>
      <rect x="14" y="36" width="292" height="52" rx="7" fill={accent} opacity="0.1" />
      <Bar x={88} y={46} w={144} h={9} fill={TEXT} />
      <Bar x={78} y={61} w={164} h={5} fill={TEXT_SOFT} />
      <rect x="138" y="71" width={44} height="11" rx="5.5" fill={accent} />

      {[14, 112, 210].map((x) => (
        <g key={x}>
          <rect x={x} y={96} width={92} height={50} rx="7" fill={CARD} stroke={LINE} strokeWidth="1" />
          <rect x={x + 8} y={104} width={14} height={14} rx="4" fill={imageFill} />
          <Bar x={x + 27} y={108.5} w={40} h={5} fill={TEXT} />
          <Bar x={x + 8} y={125} w={70} h={4} fill={TEXT_SOFT} />
          <Bar x={x + 8} y={133} w={52} h={4} fill={TEXT_DIM} />
        </g>
      ))}

      <Bar x={14} y={160} w={132} h={6} fill={TEXT} />
      <Bar x={14} y={172} w={120} h={4} fill={TEXT_SOFT} />
      <Bar x={14} y={181} w={126} h={4} fill={TEXT_DIM} />
      <Bar x={162} y={160} w={144} h={6} fill={TEXT} />
      <Bar x={162} y={172} w={110} h={4} fill={TEXT_SOFT} />
      <Bar x={162} y={181} w={132} h={4} fill={TEXT_DIM} />
    </>
  )
}

const LAYOUTS: Record<DemoLayout, (context: PreviewContext) => ReactElement> = {
  tienda: TiendaLayout,
  citas: CitasLayout,
  servicios: ServiciosLayout,
}

/**
 * Vista previa automática de una demo: un mini-sitio dibujado en SVG,
 * con el color y el icono del giro del negocio.
 */
export function DemoPreview({
  accent,
  icon,
  layout,
  className,
}: {
  accent: string
  icon: DemoIcon
  layout: DemoLayout
  className?: string
}) {
  const uid = useUid('dp')
  const imageFill = `url(#${uid}-image)`

  return (
    <svg
      viewBox="0 0 320 200"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${uid}-image`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.5" />
          <stop offset="1" stopColor={accent} stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect width="320" height="200" fill={PAGE} />
      <Nav accent={accent} />
      {LAYOUTS[layout]({ accent, Icon: DEMO_ICON_MAP[icon], imageFill })}
    </svg>
  )
}
