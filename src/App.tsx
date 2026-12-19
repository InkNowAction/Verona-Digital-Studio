import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Contact } from './components/sections/Contact'
import { Demos } from './components/sections/Demos'
import { Hero } from './components/sections/Hero'
import { Portfolio } from './components/sections/Portfolio'
import { Process } from './components/sections/Process'
import { Reasons } from './components/sections/Reasons'
import { Services } from './components/sections/Services'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'

export default function App() {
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
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
