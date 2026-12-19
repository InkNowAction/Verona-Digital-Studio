import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { trackEvent } from '../lib/track'
import { standalonePage } from '../lib/router'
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

/** Idioma que el visitante ya eligió: primero el almacenamiento local y luego la cookie. */
function savedLanguage(): Language | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLanguage(stored)) return stored
  } catch {
    // Sin almacenamiento disponible.
  }
  const cookie = document.cookie.match(/(?:^|;\s*)vds_lang=(es|en)/)
  return cookie && isLanguage(cookie[1]) ? cookie[1] : null
}

/** Idioma del navegador: español si empieza por "es"; en cualquier otro caso, inglés. */
function browserLanguage(): Language {
  const preferred =
    typeof navigator === 'undefined' ? [] : [navigator.language, ...(navigator.languages ?? [])]
  return preferred.some((code) => code.toLowerCase().startsWith('es')) ? 'es' : 'en'
}

function detectLanguage(): Language {
  return savedLanguage() ?? browserLanguage()
}

/**
 * Aplica el idioma a la pestaña. El título y la descripción solo se ponen en la página
 * principal: las páginas sueltas (gracias, legales) escriben el suyo propio.
 */
function applyToDocument(lang: Language) {
  const t = DICTIONARIES[lang]
  document.documentElement.lang = t.meta.lang
  if (standalonePage(window.location.pathname)) return
  document.title = t.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
}

/**
 * Idioma del sitio ('es' | 'en').
 * Al entrar usa el idioma guardado; si no hay, el del navegador.
 * La elección se guarda en localStorage (vds_lang) y en una cookie ligera.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectLanguage)

  useEffect(() => {
    applyToDocument(lang)
  }, [lang])

  const setLang = useCallback((next: Language) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sin almacenamiento: vale la cookie.
    }
    document.cookie = `${COOKIE}=${next}; max-age=31536000; path=/; samesite=lax`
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
