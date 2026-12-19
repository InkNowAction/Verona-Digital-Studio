import { useEffect } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollToTopButton } from './components/layout/ScrollToTopButton'
import { Contact } from './components/sections/Contact'
import { Demos } from './components/sections/Demos'
import { Hero } from './components/sections/Hero'
import { Plans } from './components/sections/Plans'
import { Portfolio } from './components/sections/Portfolio'
import { Process } from './components/sections/Process'
import { Reasons } from './components/sections/Reasons'
import { Services } from './components/sections/Services'
import { useClickTracking } from './hooks/useClickTracking'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import { isGracias, usePathname } from './lib/router'
import { loadGoogleTag } from './lib/track'
import { Gracias } from './pages/Gracias'

/** Página principal (una sola pantalla larga). */
function Landing() {
  useRevealOnScroll()

  return (
    <>
      {/* Enlace de accesibilidad para ir directo al contenido con el teclado */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-electric-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-navy-950"
      >
        Saltar al contenido
      </a>

      <Navbar />

      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Reasons />
        <Services />
        <Portfolio />
        <Demos />
        <Process />
        <Plans />
        <Contact />
      </main>

      <Footer />
      <ScrollToTopButton />
    </>
  )
}

export default function App() {
  const pathname = usePathname()

  // Medición: cada clic en "Llamar" o "WhatsApp" se registra, en cualquier página.
  useClickTracking()

  // Carga la etiqueta de Google Ads cuando tengas tu ID de conversión (src/lib/track.ts).
  useEffect(() => {
    loadGoogleTag()
  }, [])

  return isGracias(pathname) ? <Gracias /> : <Landing />
}
