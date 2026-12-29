import type { Language } from './translations'

/**
 * Idioma con el que se abre la web: primero el del enlace (?lang=en | ?lang=es, por ejemplo la URL
 * final de un anuncio), luego el que el visitante ya eligió (almacenamiento local o cookie
 * "vds_lang") y, si no hay, el del navegador: español si alguno de sus idiomas empieza por "es";
 * en cualquier otro caso, inglés.
 *
 * OJO: esta función no puede usar nada de fuera (ni importaciones ni constantes del archivo).
 * scripts/postbuild.mjs la copia tal cual dentro del HTML, para saber el idioma antes de pintar.
 */
export function detectLanguage(): Language {
  const valid = (value: unknown): value is Language => value === 'es' || value === 'en'

  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
    if (valid(fromUrl)) return fromUrl
  } catch {
    // Dirección ilegible: se sigue con lo guardado.
  }
  try {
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
