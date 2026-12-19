import { Globe, MapPin, Phone } from 'lucide-react'
import { NAV_LINKS } from '../../data/navigation'
import { SERVICES } from '../../data/services'
import { SITE, TEL_LINK, cn, waLink } from '../../lib/site'
import { LogoLockup } from '../icons/Logo'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { CONTAINER } from '../ui/Primitives'

const linkClass =
  'inline-flex items-center gap-2 text-slate-400 transition-colors duration-200 outline-none hover:text-white focus-visible:text-white'

/** Pie de página. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-navy-700/70 bg-navy-950">
      <div className={cn(CONTAINER, 'grid gap-x-8 gap-y-10 py-14 md:grid-cols-12 lg:py-16')}>
        {/* Marca */}
        <div className="md:col-span-4">
          <a
            href="#inicio"
            aria-label={`${SITE.name} — ir al inicio`}
            className="inline-block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
          >
            <LogoLockup markClassName="size-12 rounded-xl" />
          </a>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-slate-400">
            {SITE.tagline}. Webs informativas, tiendas online, catálogos, sistemas de gestión y
            automatizaciones para negocios locales y latinos en EE. UU.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-300">
            <MapPin className="size-4 text-electric-400" aria-hidden="true" />
            {SITE.location}
          </p>
        </div>

        {/* Navegación */}
        <nav aria-label="Navegación del pie" className="md:col-span-2">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Navegación</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Servicios */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Servicios</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href="#servicios" className={linkClass}>
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-bold text-whatsapp transition-colors duration-200 outline-none hover:text-whatsapp-400 focus-visible:ring-2 focus-visible:ring-electric-400"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                WhatsApp: {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={TEL_LINK} className={cn(linkClass, 'font-semibold text-slate-300')}>
                <Phone className="size-4 shrink-0 text-electric-400" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={SITE.url}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <Globe className="size-4 shrink-0 text-electric-400" aria-hidden="true" />
                {SITE.domain}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-700/60">
        <div
          className={cn(
            CONTAINER,
            'flex flex-col items-center justify-between gap-2 py-6 text-center text-sm text-slate-400 sm:flex-row sm:text-left',
          )}
        >
          <p>
            © {year} {SITE.name}
          </p>
          <p>{SITE.domain}</p>
        </div>
      </div>
    </footer>
  )
}
