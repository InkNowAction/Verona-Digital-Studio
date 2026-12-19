import { useEffect, useState } from 'react'

/**
 * El sitio es estático y puede estar publicado en la raíz de un dominio ('/') o dentro
 * de una carpeta ('/mi-repo/'). Estas funciones averiguan la carpeta sobre la marcha.
 */

/** Carpeta donde está publicado el sitio, con barra final: '/', '/mi-repo/'… */
export function basePath(): string {
  const { pathname } = window.location
  const base = pathname.replace(/gracias\/?$/i, '').replace(/index\.html$/, '')
  return base.endsWith('/') ? base : `${base}/`
}

/** Dirección del inicio del sitio. */
export const homeUrl = (): string => basePath()

/** Dirección de la página de gracias: '/gracias/' o '/mi-repo/gracias/'. */
export const graciasUrl = (): string => `${basePath()}gracias/`

/** ¿Estamos en la página de gracias? Vale con o sin barra final y en cualquier carpeta. */
export const isGracias = (pathname: string): boolean => /\/gracias\/?$/i.test(pathname)

/** Ruta actual del sitio. Se actualiza al usar los botones atrás/adelante del navegador. */
export function usePathname(): string {
  const [pathname, setPathname] = useState(() => window.location.pathname)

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
