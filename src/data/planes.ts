import { RefreshCw, Rocket, Sparkles, type LucideIcon } from 'lucide-react'
import type { PlanId } from '../i18n/parts/proceso-planes'

/**
 * Planes y Google Ads. Aquí va lo que no es texto: precio, icono y cuál está destacado.
 * Los textos (título, qué incluye, botón y mensaje de WhatsApp) están en
 * src/i18n/parts/proceso-planes.ts, en español e inglés.
 */
export interface Plan {
  id: PlanId
  /** Precio en grande. Vacío = se usa "customPrice" de los textos, que cambia con el idioma. */
  price: string
  icon: LucideIcon
  /** El plan que más conviene: se muestra resaltado y va primero en celular. */
  recommended?: boolean
}

export const PLANS: readonly Plan[] = [
  { id: 'setup-inicial', price: '$200 – $400', icon: Rocket },
  { id: 'combo-web-ads', price: '', icon: Sparkles, recommended: true },
  { id: 'manejo-mensual', price: '$150 – $300', icon: RefreshCw },
]

/**
 * Límites de la calculadora de Google Ads. Son los rangos publicados: presupuesto para Google
 * ($300 a $1,000+) y Manejo Mensual ($150 a $300). Si cambias esos precios, cámbialos también aquí.
 */
export const ADS_CALCULATOR = {
  client: 300,
  google: { min: 300, max: 1000, step: 50, start: 300 },
  management: { min: 150, max: 300, step: 50, start: 150 },
} as const
