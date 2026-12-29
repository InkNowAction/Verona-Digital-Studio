import { useEffect } from 'react'
import { CookieConsent } from './components/layout/CookieConsent'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollToTopButton } from './components/layout/ScrollToTopButton'
import { LegalPage } from './components/LegalPage'
import { Addons } from './components/sections/Addons'
import { Contact } from './components/sections/Contact'
import { Demos } from './components/sections/Demos'
import { Faq } from './components/sections/Faq'
import { Guarantees } from './components/sections/Guarantees'
import { Hero } from './components/sections/Hero'
import { Metrics } from './components/sections/Metrics'
import { Packages } from './components/sections/Packages'
import { Plans } from './components/sections/Plans'
import { Portfolio } from './components/sections/Portfolio'
import { Process } from './components/sections/Process'
import { Reasons } from './components/sections/Reasons'
import { Services } from './components/sections/Services'
import { Testimonials } from './components/sections/Testimonials'
import { useClickTracking } from './hooks/useClickTracking'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import { LanguageProvider, useLanguage } from './i18n'
import type { Language } from './i18n/translations'
import { standalonePage, usePathname } from './lib/router'
import { loadGoogleTag } from './lib/track'
import { Gracias } from './pages/Gracias'

/** Página principal (una sola pantalla larga). */
function Landing() {
  // Al cambiar de idioma se vuelven a revisar los elementos con aparición suave,
  // para que ninguno quede oculto.
  const { lang, t } = useLanguage()
  useRevealOnScroll(lang)

  return (
    <>
      {/* Enlace de accesibilidad para ir directo al contenido con el teclado */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-electric-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-navy-950"
      >
        {t.nav.skip}
      </a>

      <Navbar />

      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Reasons />
        <Services />
        <Portfolio />
        <Demos />
        <Process />
        <Packages />
        <Guarantees />
        <Addons />
        <Plans />
        <Metrics />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <ScrollToTopButton />
      <CookieConsent />
    </>
  )
}

function Site() {
  const pathname = usePathname()

  // Medición: cada clic en "Llamar" o "WhatsApp" se registra, en cualquier página.
  useClickTracking()

  // Carga la etiqueta de Google Ads cuando tengas tu ID de conversión (src/lib/track.ts)
  // y el visitante haya aceptado la medición en el aviso de cookies.
  useEffect(() => {
    loadGoogleTag()
  }, [])

  // Página suelta (/gracias/, /privacidad/, /cookies/, /accesibilidad/, /sms/) o la principal.
  const page = standalonePage(pathname)

  return page === 'gracias' ? <Gracias /> : page ? <LegalPage page={page} /> : <Landing />
}

/** Raíz de la aplicación: el proveedor de idioma (es | en) envuelve todo el sitio. */
export default function App({ serverLang }: { serverLang?: Language }) {
  return (
    <LanguageProvider serverLang={serverLang}>
      <Site />
    </LanguageProvider>
  )
}
