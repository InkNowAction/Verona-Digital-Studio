import type { NavId } from '../i18n/parts/inicio'

/**
 * Secciones del sitio, en el orden del menú. El "id" coincide con el de cada <section>.
 * Los nombres del menú están en src/i18n/parts/inicio.ts (`nav.links`).
 */
export const NAV_IDS: readonly NavId[] = ['servicios', 'portafolio', 'demos', 'proceso', 'paquetes', 'planes', 'contacto']

export interface NavLink {
  id: NavId
}

export const NAV_LINKS: readonly NavLink[] = NAV_IDS.map((id) => ({ id }))
