import type { LucideIcon } from 'lucide-react'
import { MessageCircle, MonitorSmartphone, Rocket } from 'lucide-react'

export interface ProcessStep {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

/** Los 3 pasos de "Cómo Trabajamos". */
export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Me cuentas tu negocio',
    description:
      'Escríbeme por WhatsApp o hagamos una llamada rápida. Necesito entender qué haces, a quién atiendes y qué necesitas.',
    icon: MessageCircle,
  },
  {
    number: '02',
    title: 'Te muestro una propuesta visual real',
    description:
      'Antes de lanzar, ves cómo va quedando tu web con una propuesta visual real. La revisamos juntos y la ajusto contigo.',
    icon: MonitorSmartphone,
  },
  {
    number: '03',
    title: 'Publicamos tu web',
    description:
      'Tu página queda lista en Google y funcionando perfecta en tu celular, para que tus clientes te encuentren desde el primer día.',
    icon: Rocket,
  },
]
