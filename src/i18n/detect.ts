import type { Language } from './translations'

/**
 * Cada idioma tiene su portada: "/" en español y "/en/" en inglés. Ahí manda la dirección, para que
 * Google siempre vea el mismo idioma en cada una.
 *
 * En las demás páginas (gracias y legales), que tienen una sola dirección, el idioma es: el del enlace
 * (?lang=en | ?lang=es), el de la portada de la que se viene, el que el visitante ya eligió
 * (almacenamiento local o cookie "vds_lang") y, si no hay, el del navegador.
 *
 * OJO: las dos funciones de este archivo no pueden usar nada de fuera (ni importaciones ni constantes
 * del archivo). scripts/postbuild.mjs las copia tal cual dentro del HTML.
 *
 * `base` es la carpeta donde está publicado el sitio, con barra final ('/' en el dominio propio).
 */
export function detectLanguage(base: string): Language {
  const valid = (value: unknown): value is Language => value === 'es' || value === 'en'

  const path = window.location.pathname.replace(/index\.html$/, '')
  if (path === base) return 'es'
  if (path === `${base}en/` || path === `${base}en`) return 'en'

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
 * Al entrar a una portada: si el enlace trae ?lang= del otro idioma (anuncios y enlaces ya
 * compartidos), o si el visitante eligió inglés en otra visita, lo lleva a la portada que toca con el
 * resto de la dirección intacto (gclid, #planes…). Devuelve true si está cambiando de página.
 *
 * El idioma del navegador NO redirige: el de Google suele ser inglés y dejaría de ver la portada en
 * español. En ese caso solo se enseña el enlace "Read in English" (clase "navegador-ingles").
 */
export function openHome(base: string): boolean {
  const { pathname, search, hash } = window.location
  const path = pathname.replace(/index\.html$/, '')
  const isSpanish = path === base
  if (!isSpanish && path !== `${base}en/`) return false

  let wanted: string | null | undefined = null
  try {
    wanted = new URLSearchParams(search).get('lang')?.toLowerCase()
    if (isSpanish && !wanted) wanted = window.localStorage.getItem('vds_lang')
  } catch {
    // Sin almacenamiento disponible: vale la cookie.
  }
  if (isSpanish && !wanted) wanted = document.cookie.match(/(?:^|;\s*)vds_lang=(es|en)/)?.[1]

  if (isSpanish ? wanted === 'en' : wanted === 'es') {
    window.location.replace(`${base}${isSpanish ? 'en/' : ''}${search}${hash}`)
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
