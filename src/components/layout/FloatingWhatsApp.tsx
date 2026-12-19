import { SITE, waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'

/** Botón flotante de WhatsApp, en la esquina inferior derecha. */
export function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp al ${SITE.phoneDisplay}`}
      className="group fixed bottom-4 right-4 z-40 block size-14 rounded-full bg-whatsapp text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.8),0_0_0_3px_rgba(255,255,255,0.92)] transition-transform duration-300 ease-out outline-none hover:scale-110 focus-visible:ring-4 focus-visible:ring-electric-400 active:scale-95 sm:bottom-6 sm:right-6 sm:size-16"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-whatsapp/70 motion-safe:animate-pulse-ring"
      />
      <WhatsAppIcon className="relative mx-auto block size-7 transition-transform duration-300 ease-out group-hover:scale-110 sm:size-8" />

      <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-navy-600 bg-navy-900/95 px-3.5 py-2 text-sm font-bold text-white opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        ¿Hablamos?
      </span>
    </a>
  )
}
