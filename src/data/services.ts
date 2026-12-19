import { Bot, Building, Database, Globe, LayoutGrid, ShoppingCart, type LucideIcon } from 'lucide-react'
import type { ServiceId } from '../i18n/parts/servicios'

export interface Service {
  id: ServiceId
  icon: LucideIcon
}

/** Los 6 servicios. Sus textos (español e inglés) están en src/i18n/parts/servicios.ts. */
export const SERVICES: readonly Service[] = [
  { id: 'webs-informativas', icon: Globe },
  { id: 'sitios-empresariales', icon: Building },
  { id: 'catalogos-digitales', icon: LayoutGrid },
  { id: 'tiendas-online', icon: ShoppingCart },
  { id: 'sistemas-gestion', icon: Database },
  { id: 'automatizaciones-whatsapp', icon: Bot },
]
