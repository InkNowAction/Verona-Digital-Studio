import { KeyRound, PenTool, ShieldCheck, Zap, type LucideIcon } from 'lucide-react'
import type { GuaranteeId } from '../i18n/parts/garantias'

export interface Guarantee {
  id: GuaranteeId
  icon: LucideIcon
}

/** Los 4 sellos de la franja "Propiedad y garantías". Sus textos están en src/i18n/parts/garantias.ts. */
export const GUARANTEES: readonly Guarantee[] = [
  { id: 'tuyo', icon: KeyRound },
  { id: 'diseno', icon: PenTool },
  { id: 'rapido', icon: Zap },
  { id: 'transparente', icon: ShieldCheck },
]
