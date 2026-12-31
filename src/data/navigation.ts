import type { Language } from '../i18n/translations'
import type { NavId } from '../i18n/parts/inicio'
import { currentPage, linkTo } from '../lib/router'

/**
 * Enlaces del menú, en orden. Los nombres están en src/i18n/parts/inicio.ts (`nav.links`).
 * "paquetes" es una sección de Páginas web; "contacto" está al final de cada página.
 */
export const NAV_IDS: readonly NavId[] = ['paginas-web', 'paquetes', 'google-ads', 'demos', 'contacto']

/** Secciones que se vigilan al bajar para saber qué enlace marcar ("addons" ya no es "paquetes"). */
export const NAV_SECTIONS: readonly string[] = ['paquetes', 'addons', 'contacto']

export function navHref(id: NavId, lang: Language): string {
  if (id === 'contacto') return '#contacto'
  return id === 'paquetes' ? linkTo('paginas-web', lang, 'paquetes') : linkTo(id, lang)
}

/** Enlace que corresponde a lo que se está viendo. */
export function activeNav(section: string): string {
  return section === 'contacto' || section === 'paquetes' ? section : currentPage()
}
