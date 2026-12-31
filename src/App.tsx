import { useEffect, type ReactNode } from 'react'
import { CookieConsent } from './components/layout/CookieConsent'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollToTopButton } from './components/layout/ScrollToTopButton'
import { LegalPage } from './components/LegalPage'
import { AdsBudget } from './components/sections/AdsBudget'
import { AdsHero } from './components/sections/AdsHero'
import { Addons } from './components/sections/Addons'
import { Contact } from './components/sections/Contact'
import { Demos } from './components/sections/Demos'
import { Faq } from './components/sections/Faq'
import { Guarantees } from './components/sections/Guarantees'
import { Hero } from './components/sections/Hero'
import { Metrics } from './components/sections/Metrics'
import { Packages } from './components/sections/Packages'
import { PackagesSummary } from './components/sections/PackagesSummary'
import { Plans } from './components/sections/Plans'
import { Portfolio } from './components/sections/Portfolio'
import { Process } from './components/sections/Process'
import { Routes } from './components/sections/Routes'
import { Services } from './components/sections/Services'
import { Testimonials } from './components/sections/Testimonials'
import { WebHero } from './components/sections/WebHero'
import { FAQ_HOME, FAQ_WEB } from './data/faq'
import type { PageId } from './data/pages'
import { useClickTracking } from './hooks/useClickTracking'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import { LanguageProvider, useLanguage } from './i18n'
import type { Language } from './i18n/translations'
import { currentPage, standalonePage, usePathname } from './lib/router'
import { loadGoogleTag } from './lib/track'
import { Gracias } from './pages/Gracias'

/** Lo que comparten la portada y las páginas de servicios: menú, contacto, pie y aviso de cookies. */
function Page({ children }: { children: ReactNode }) {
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
        {children}
        <Contact />
      </main>

      <Footer />
      <ScrollToTopButton />
      <CookieConsent />
    </>
  )
}

/** Secciones de cada página, antes del contacto. */
const PAGE_CONTENT: Record<PageId, ReactNode> = {
  inicio: (
    <>
      <Hero />
      <Routes />
      <Portfolio />
      <PackagesSummary />
      <Metrics />
      <Testimonials />
      <Faq ids={FAQ_HOME} />
    </>
  ),
  'paginas-web': (
    <>
      <WebHero />
      <Services />
      <Packages />
      <Guarantees />
      <Addons />
      <Process />
      <Faq ids={FAQ_WEB} defaultOpen="como-se-paga" />
    </>
  ),
  'google-ads': (
    <>
      <AdsHero />
      <Plans />
      <AdsBudget />
    </>
  ),
  demos: <Demos />,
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

  // Página suelta (/gracias/, /privacidad/, /cookies/, /accesibilidad/, /sms/) o una de las del menú.
  const page = standalonePage(pathname)

  return page === 'gracias' ? <Gracias /> : page ? <LegalPage page={page} /> : <Page>{PAGE_CONTENT[currentPage()]}</Page>
}

/** Raíz de la aplicación: el proveedor de idioma (es | en) envuelve todo el sitio. */
export default function App({ serverLang }: { serverLang?: Language }) {
  return (
    <LanguageProvider serverLang={serverLang}>
      <Site />
    </LanguageProvider>
  )
}
