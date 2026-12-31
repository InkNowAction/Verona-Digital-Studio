import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { trackEvent } from '../lib/track'
import { SITE_MAP } from '../data/pages'
import { currentPage, isBilingualPage, pathTo, standalonePage } from '../lib/router'
import { detectLanguage } from './detect'
import { pageMeta } from './meta'
import { DICTIONARIES, type Dictionary, type Language } from './translations'

const STORAGE_KEY = 'vds_lang'
const COOKIE = 'vds_lang'

interface LanguageContextValue {
  lang: Language
  /** Cambia el idioma, lo guarda y actualiza la pestaña del navegador. */
  setLang: (lang: Language) => void
  /** Textos del idioma activo. */
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function isLanguage(value: unknown): value is Language {
  return value === 'es' || value === 'en'
}

/**
 * Idioma pedido en el enlace: ?lang=en o ?lang=es (por ejemplo, la URL final de un anuncio de
 * Google en inglés). Manda sobre el idioma guardado y el del navegador.
 */
function urlLanguage(): Language | null {
  try {
    const value = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
    return isLanguage(value) ? value : null
  } catch {
    return null
  }
}

/** Guarda el idioma en este navegador: almacenamiento local y una cookie ligera. */
function persistLanguage(lang: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Sin almacenamiento: vale la cookie.
  }
  document.cookie = `${COOKIE}=${lang}; max-age=31536000; path=/; samesite=lax; secure` // secure: solo viaja por https
}

/** Idioma de esta visita: las páginas legales y la de gracias se abren en el mismo que la portada. */
function rememberVisit(lang: Language) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Sin almacenamiento: se usa el guardado o el del navegador.
  }
}

/**
 * Al cambiar de idioma con el selector, la dirección se actualiza sin recargar ("/" o "/en/"…, y
 * ?lang= si lo traía): así, al recargar o compartir el enlace, se abre en el idioma elegido.
 */
function syncUrlLanguage(lang: Language) {
  try {
    const url = new URL(window.location.href)
    if (isBilingualPage()) url.pathname = pathTo(currentPage(), lang)
    if (url.searchParams.has('lang')) url.searchParams.set('lang', lang)
    window.history.replaceState(window.history.state, '', url)
  } catch {
    // Sin History API: no pasa nada, el idioma ya quedó guardado.
  }
}

/** Cambia el contenido de una meta etiqueta; si no existe todavía, la crea. */
function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.append(tag)
  }
  tag.setAttribute('content', content)
}

/**
 * Aplica el idioma a la pestaña: el atributo lang, el título y las meta etiquetas que dependen
 * del idioma (descripción, Open Graph y Twitter). El título y las metas solo se ponen en las
 * páginas con dos direcciones: las páginas sueltas (gracias, legales) escriben el suyo propio.
 */
function applyToDocument(lang: Language) {
  const t = DICTIONARIES[lang]
  document.documentElement.lang = t.meta.lang
  if (standalonePage(window.location.pathname)) return
  const meta = pageMeta(currentPage(), lang)
  document.title = meta.title
  upsertMeta('name', 'description', meta.description)
  upsertMeta('property', 'og:title', meta.ogTitle)
  upsertMeta('property', 'og:description', meta.ogDescription)
  upsertMeta('property', 'og:locale', meta.locale)
  upsertMeta('name', 'twitter:title', meta.ogTitle)
  upsertMeta('name', 'twitter:description', meta.ogDescription)
  upsertMeta('property', 'og:url', meta.url)
  document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.url)
}

/**
 * Idioma del sitio ('es' | 'en').
 * Al entrar lo decide detectLanguage (src/i18n/detect.ts): "/" es español y "/en/" es inglés.
 * La elección se guarda en localStorage (vds_lang) y en una cookie ligera.
 */
export function LanguageProvider({ children, serverLang = 'es' }: { children: ReactNode; serverLang?: Language }) {
  const [lang, setLangState] = useState<Language>(() =>
    // Al compilar el HTML no hay navegador: el idioma lo pone cada página (src/entry-server.tsx).
    typeof window === 'undefined' ? serverLang : detectLanguage(import.meta.env.BASE_URL, SITE_MAP),
  )

  // Al entrar: se aplica antes del primer pintado, para que la pestaña no muestre un instante
  // el español del HTML si el visitante ya tenía otro idioma guardado. Al cambiar de idioma
  // no hace falta esperar a ningún efecto: setLang lo aplica en el mismo instante del clic.
  useLayoutEffect(() => {
    applyToDocument(lang)
    rememberVisit(lang)
    // Si el idioma vino en el enlace (?lang=en), se guarda: la página de gracias y las próximas
    // visitas se abren en ese mismo idioma.
    if (urlLanguage()) persistLanguage(lang)
  }, [])

  const setLang = useCallback((next: Language) => {
    // Antes de que React vuelva a pintar: la pestaña cambia en el mismo instante del clic.
    applyToDocument(next)
    setLangState(next)
    persistLanguage(next)
    rememberVisit(next)
    syncUrlLanguage(next)
    trackEvent('switch_language', { lang: next })
  }, [])

  const value = useMemo(() => ({ lang, setLang, t: DICTIONARIES[lang] }), [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

/** Idioma activo y sus textos. Debe usarse dentro de <LanguageProvider>. */
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage debe usarse dentro de LanguageProvider.')
  return context
}
