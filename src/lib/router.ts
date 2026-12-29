import { useEffect, useState } from 'react'
import { LEGAL_IDS, type LegalId } from '../data/legal'
import type { Language } from '../i18n/translations'

/**
 * El sitio es estático y puede estar publicado en la raíz de un dominio ('/') o dentro
 * de una carpeta ('/mi-repo/'). Estas funciones averiguan la carpeta sobre la marcha.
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
export function basePath(): string {
  const base = currentPath()
    .replace(PAGE_PATTERN, '')
    .replace(/index\.html$/, '')
    .replace(/\/en\/?$/, '/')
  return base.endsWith('/') ? base : `${base}/`
}

/** Portada de cada idioma: '/' en español y '/en/' en inglés. */
export const homeUrl = (lang: Language): string => `${basePath()}${lang === 'en' ? 'en/' : ''}`

/** ¿La dirección actual es una de las dos portadas? (una dirección que no existe no lo es) */
export function isHome(): boolean {
  const path = currentPath().replace(/index\.html$/, '')
  const base = import.meta.env.BASE_URL
  return path === base || path === `${base}en/`
}

/** Dirección de una página suelta del sitio: '/cookies/' o '/mi-repo/cookies/'. */
export function pageUrl(page: 'gracias' | LegalId): string {
  return `${basePath()}${page}/`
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
  window.history.pushState({ ...state }, '', to.startsWith('/') ? `${basePath()}${to.slice(1)}` : to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

/** Datos que viajaron con la ruta actual. */
export function routeState<T extends Record<string, unknown>>(): T {
  return (window.history.state ?? {}) as T
}
