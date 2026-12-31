import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import '@fontsource-variable/plus-jakarta-sans'
import './index.css'
import App from './App.tsx'
import { SITE_MAP } from './data/pages'
import { detectLanguage, openPage } from './i18n/detect'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

const base = import.meta.env.BASE_URL

if (openPage(base, SITE_MAP)) {
  // Va camino de otra página (otro idioma o una sección que se mudó): no hay nada que dibujar aquí.
} else if (container.hasChildNodes() && detectLanguage(base, SITE_MAP) === document.documentElement.lang) {
  // El HTML ya trae la página en este idioma: React la aprovecha sin volver a dibujarla.
  hydrateRoot(container, app)
} else {
  // Página legal en inglés (o servidor de desarrollo): se dibuja entera. El HTML en español está oculto desde el
  // <head> con la clase "espera-idioma" (ver scripts/postbuild.mjs) y se cambia antes de mostrarse.
  container.textContent = ''
  const root = createRoot(container)
  flushSync(() => root.render(app))
  document.documentElement.classList.remove('espera-idioma')
  // Con la página recién dibujada, el navegador ya no salta solo a #paquetes, #contacto…
  const id = decodeURIComponent(window.location.hash.slice(1))
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
}
