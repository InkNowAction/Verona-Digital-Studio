import type { SiteMap } from '../data/pages'
import type { Language } from './translations'

/**
 * La portada y las páginas de servicios tienen una dirección por idioma ("/" y "/en/", "/paginas-web/" y
 * "/en/websites/"…). Ahí manda la dirección, para que Google siempre vea el mismo idioma en cada una.
 *
 * En las demás páginas (gracias y legales), que tienen una sola dirección, el idioma es: el del enlace
 * (?lang=en | ?lang=es), el de la portada de la que se viene, el que el visitante ya eligió
 * (almacenamiento local o cookie "vds_lang") y, si no hay, el del navegador.
 *
 * OJO: las dos funciones de este archivo no pueden usar nada de fuera (ni importaciones ni constantes
 * del archivo). scripts/postbuild.mjs las copia tal cual dentro del HTML.
 *
 * `base` es la carpeta donde está publicado el sitio, con barra final ('/' en el dominio propio), y `site`
 * trae las direcciones de cada página (SITE_MAP, en src/data/pages.ts).
 */
export function detectLanguage(base: string, site: SiteMap): Language {
  const valid = (value: unknown): value is Language => value === 'es' || value === 'en'

  const path = window.location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  for (const page of Object.values(site.pages)) {
    if (path === base + page.es) return 'es'
    if (path === base + page.en) return 'en'
  }

  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
    if (valid(fromUrl)) return fromUrl
  } catch {
    // Dirección ilegible: se sigue con lo guardado.
  }
  try {
    const visit = window.sessionStorage.getItem('vds_lang')
    if (valid(visit)) return visit
    const stored = window.localStorage.getItem('vds_lang')
    if (valid(stored)) return stored
  } catch {
    // Sin almacenamiento disponible.
  }
  const cookie = document.cookie.match(/(?:^|;\s*)vds_lang=(es|en)/)
  if (cookie && valid(cookie[1])) return cookie[1]

  const preferred = [navigator.language, ...(navigator.languages ?? [])]
  return preferred.some((code) => code?.toLowerCase().startsWith('es')) ? 'es' : 'en'
}

/**
 * Al entrar a una página con dos idiomas, lleva a la dirección que toca, con el resto intacto (gclid…):
 *  - si el enlace trae ?lang= del otro idioma (anuncios y enlaces ya compartidos), o si el visitante
 *    eligió inglés en otra visita, a la misma página en ese idioma;
 *  - si es un enlace viejo a una sección que ya no está en la portada (/#paquetes, /#planes…), a su
 *    página nueva.
 * Devuelve true si está cambiando de página.
 *
 * El idioma del navegador NO redirige: el de Google suele ser inglés y dejaría de ver las páginas en
 * español. En ese caso solo se enseña el enlace "Read in English" (clase "navegador-ingles").
 */
export function openPage(base: string, site: SiteMap): boolean {
  const { pathname, search, hash } = window.location
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  const id = Object.keys(site.pages).find((key) => path === base + site.pages[key].es || path === base + site.pages[key].en)
  if (!id) return false
  const isSpanish = path === base + site.pages[id].es

  let wanted: string | null | undefined = null
  try {
    wanted = new URLSearchParams(search).get('lang')?.toLowerCase()
    if (isSpanish && !wanted) wanted = window.localStorage.getItem('vds_lang')
  } catch {
    // Sin almacenamiento disponible: vale la cookie.
  }
  if (isSpanish && !wanted) wanted = document.cookie.match(/(?:^|;\s*)vds_lang=(es|en)/)?.[1]

  const section = hash.slice(1)
  const target = id === 'inicio' && Object.keys(site.moved).includes(section) ? site.moved[section] : id
  const lang = wanted === 'es' || wanted === 'en' ? wanted : isSpanish ? 'es' : 'en'
  const url = base + site.pages[target][lang]
  if (url !== path) {
    window.location.replace(url + search + hash)
    return true
  }
  if (isSpanish && !wanted) {
    const preferred = [navigator.language, ...(navigator.languages ?? [])]
    if (!preferred.some((code) => code?.toLowerCase().startsWith('es'))) {
      document.documentElement.classList.add('navegador-ingles')
    }
  }
  return false
}
