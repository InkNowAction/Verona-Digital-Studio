import { MessageCircle, MonitorSmartphone, Rocket, type LucideIcon } from 'lucide-react'

export interface ProcessStep {
  /** Número que se muestra en grande ("01", "02"…). */
  number: string
  icon: LucideIcon
}

/** Los 3 pasos de "Cómo trabajamos". Sus textos están en src/i18n/parts/proceso-planes.ts. */
export const PROCESS_STEPS: readonly ProcessStep[] = [
  { number: '01', icon: MessageCircle },
  { number: '02', icon: MonitorSmartphone },
  { number: '03', icon: Rocket },
]
