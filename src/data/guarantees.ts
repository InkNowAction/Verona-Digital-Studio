import { CreditCard, KeyRound, Target, TrendingUp, type LucideIcon } from 'lucide-react'
import type { GuaranteeId } from '../i18n/parts/garantias-addons'

export interface Guarantee {
  id: GuaranteeId
  icon: LucideIcon
}

/** Propiedad y garantías. Los textos están en src/i18n/parts/garantias-addons.ts. */
export const GUARANTEES: readonly Guarantee[] = [
  { id: 'dominio-y-codigo', icon: KeyRound },
  { id: 'cuentas-directas', icon: CreditCard },
  { id: 'ruta-de-mejora', icon: TrendingUp },
  { id: 'enfoque-en-resultados', icon: Target },
]
