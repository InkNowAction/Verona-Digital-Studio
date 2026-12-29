import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { detectLanguage, openHome } from './i18n/detect'
import { DICTIONARIES, type Language } from './i18n/translations'
import { setServerPath } from './lib/router'

/**
 * Solo se usa al compilar (scripts/postbuild.mjs): escribe cada página como HTML (la portada, en los dos idiomas),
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
export const openHomeSource: string = openHome.toString()

/** Título, descripción y nombres de los servicios en inglés, para la cabecera de /en/. */
export const english = {
  meta: DICTIONARIES.en.meta,
  services: Object.values(DICTIONARIES.en.services.items).map((item) => item.title),
}

/** Carpeta donde se publica el sitio ('/' salvo que se defina VITE_BASE_PATH). */
export const base: string = import.meta.env.BASE_URL
