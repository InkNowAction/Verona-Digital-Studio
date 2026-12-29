import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { detectLanguage } from './i18n/detect'
import { setServerPath } from './lib/router'

/**
 * Solo se usa al compilar (scripts/postbuild.mjs): escribe cada página en español como HTML,
 * para que Google y quien no ejecute JavaScript puedan leerla.
 */
export function render(path: string): string {
  setServerPath(path)
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

/** Código de la detección de idioma, para incluirlo en el <head>. */
export const detectLanguageSource: string = detectLanguage.toString()

/** Carpeta donde se publica el sitio ('/' salvo que se defina VITE_BASE_PATH). */
export const base: string = import.meta.env.BASE_URL
