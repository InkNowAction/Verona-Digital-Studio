import { Blocks, Rocket, ShoppingCart, TrendingUp, type LucideIcon } from 'lucide-react'
import type { PackageId } from '../i18n/parts/paquetes'

export interface SitePackage {
  id: PackageId
  icon: LucideIcon
  /** Precio tal como se muestra (ej.: '$299'). '' = se muestra "Consultar precio". */
  price: string
  /** Precio de referencia que se muestra tachado (ej.: '$399'). '' = no se muestra. */
  anchorPrice?: string
  /** El paquete destacado con la etiqueta "Más popular". */
  popular?: boolean
}

/**
 * Paquetes de sitio web. Sus textos (en español e inglés) están en src/i18n/parts/paquetes.ts.
 * Escribe aquí los precios: son iguales en los dos idiomas.
 *
 * ⚠ Referenciales: promedio de mercado 2026 en su extremo económico (negocios locales de EE. UU.).
 *   Ajusta cada cifra a tu tarifa real antes de publicar. "Custom" se cotiza a medida.
 */
export const PACKAGES: readonly SitePackage[] = [
  { id: 'starter', icon: Rocket, price: '$399' },
  { id: 'growth', icon: TrendingUp, price: '$899', anchorPrice: '', popular: true },
  { id: 'ecommerce', icon: ShoppingCart, price: '$1,899' },
  { id: 'custom', icon: Blocks, price: '' },
]
