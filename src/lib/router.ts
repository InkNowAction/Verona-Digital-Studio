import { useEffect, useState } from 'react'
import { PAGES, PAGE_IDS, type PageId } from '../data/pages'
import { LEGAL_IDS, type LegalId } from '../data/legal'
import type { Language } from '../i18n/translations'

/**
 * El sitio es estático: cada página es una carpeta con su index.html. Puede estar en la raíz de un
 * dominio ('/') o dentro de una carpeta ('/mi-repo/', con VITE_BASE_PATH).
 */

/** Ruta que se está escribiendo al compilar el HTML, donde no hay navegador. */
let serverPath = '/'
export const setServerPath = (path: string): void => {
  serverPath = path
}
const currentPath = (): string => (typeof window === 'undefined' ? serverPath : window.location.pathname)

/** Páginas sueltas del sitio, cada una en su propia carpeta: gracias, privacidad, cookies… */
const PAGE_PATTERN = new RegExp(`(gracias|${LEGAL_IDS.join('|')})\\/?$`, 'i')

/** Carpeta donde está publicado el sitio, con barra final: '/', '/mi-repo/'… */
const BASE: string = import.meta.env.BASE_URL

const currentSlug = (): string =>
  currentPath().replace(/index\.html$/, '').replace(/\/?$/, '/').slice(BASE.length)

const findPage = (): PageId | undefined => {
  const slug = currentSlug()
  return PAGE_IDS.find((id) => PAGES[id].es === slug || PAGES[id].en === slug)
}

/** Página actual. Una dirección que no existe muestra la portada. */
export const currentPage = (): PageId => findPage() ?? 'inicio'

/** ¿La dirección actual es de una página con versión en los dos idiomas? */
export const isBilingualPage = (): boolean => findPage() !== undefined

/** Dirección de una página en un idioma: '/paginas-web/' o '/en/websites/'. */
export const pathTo = (page: PageId, lang: Language): string => `${BASE}${PAGES[page][lang]}`

/** Enlace a una página o a una de sus secciones. Dentro de la misma página es solo '#seccion'. */
export function linkTo(page: PageId, lang: Language, section?: string): string {
  if (section && currentPage() === page) return `#${section}`
  return `${pathTo(page, lang)}${section ? `#${section}` : ''}`
}

/** Portada de cada idioma: '/' en español y '/en/' en inglés. */
export const homeUrl = (lang: Language): string => pathTo('inicio', lang)

/** Dirección de una página suelta del sitio: '/cookies/' o '/mi-repo/cookies/'. */
export function pageUrl(page: 'gracias' | LegalId): string {
  return `${BASE}${page}/`
}

/** ¿Qué página suelta se está viendo? null = la página principal. */
export function standalonePage(pathname: string): 'gracias' | LegalId | null {
  const match = PAGE_PATTERN.exec(pathname)
  return match ? (match[1].toLowerCase() as 'gracias' | LegalId) : null
}

/** Ruta actual del sitio. Se actualiza al usar los botones atrás/adelante del navegador. */
export function usePathname(): string {
  const [pathname, setPathname] = useState(currentPath)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return pathname
}

/**
 * Cambia de página sin recargar el sitio.
 * `to` es una ruta del sitio, con barra final (ej.: '/gracias/'); se adapta a la carpeta
 * donde esté publicado. `state` viaja junto con la ruta (no se ve en la dirección) y se
 * lee con `routeState()`.
 */
export function navigate(to: string, state: Record<string, unknown> = {}): void {
  window.history.pushState({ ...state }, '', to.startsWith('/') ? `${BASE}${to.slice(1)}` : to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

/** Datos que viajaron con la ruta actual. */
export function routeState<T extends Record<string, unknown>>(): T {
  return (window.history.state ?? {}) as T
}
