import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { PAGES, PAGE_IDS, SITE_MAP } from './data/pages'
import { detectLanguage, openPage } from './i18n/detect'
import { pageMeta } from './i18n/meta'
import { DICTIONARIES, type Language } from './i18n/translations'
import { setServerPath } from './lib/router'
import { SITE } from './lib/site'

/**
 * Solo se usa al compilar (scripts/postbuild.mjs): escribe cada página como HTML (las del menú, en los dos idiomas),
 * para que Google y quien no ejecute JavaScript puedan leerla.
 */
export function render(path: string, lang: Language): string {
  setServerPath(path)
  return renderToString(
    <StrictMode>
      <App serverLang={lang} />
    </StrictMode>,
  )
}

/** Código de la detección de idioma, para incluirlo en el <head>. */
export const detectLanguageSource: string = detectLanguage.toString()
export const openPageSource: string = openPage.toString()

/** Páginas con versión en los dos idiomas, con lo que cada una pone en su cabecera. */
export const pages = PAGE_IDS.flatMap((id) =>
  (['es', 'en'] as const).map((lang) => ({
    id,
    lang,
    path: PAGES[id][lang],
    name: id === 'inicio' ? SITE.name : DICTIONARIES[lang].nav.links[id],
    meta: pageMeta(id, lang),
    alternates: { es: pageMeta(id, 'es').url, en: pageMeta(id, 'en').url },
  })),
)
export const siteMap = SITE_MAP

/** Nombres de los servicios en inglés, para los datos estructurados de /en/. */
export const englishServices = Object.values(DICTIONARIES.en.services.items).map((item) => item.title)

/** Carpeta donde se publica el sitio ('/' salvo que se defina VITE_BASE_PATH). */
export const base: string = import.meta.env.BASE_URL
