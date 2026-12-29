import { RefreshCw, Rocket, TrendingUp, type LucideIcon } from 'lucide-react'
import type { PlanId } from '../i18n/parts/proceso-planes'

/**
 * Planes y Google Ads. Aquí va lo que no es texto: precio, icono y cuál está destacado.
 * Los textos (título, qué incluye, botón y mensaje de WhatsApp) están en
 * src/i18n/parts/proceso-planes.ts, en español e inglés.
 */
export interface Plan {
  id: PlanId
  /** Precio en grande. */
  price: string
  icon: LucideIcon
  /** El plan que más conviene: se muestra resaltado y va primero en celular. */
  recommended?: boolean
}

export const PLANS: readonly Plan[] = [
  { id: 'setup-inicial', price: '$200 – $400', icon: Rocket },
  { id: 'combo-web-ads', price: 'Personalizado', icon: TrendingUp, recommended: true },
  { id: 'manejo-mensual', price: '$150 – $300', icon: RefreshCw },
]
