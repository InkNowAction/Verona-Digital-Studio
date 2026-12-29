import { Globe, MapPin, Phone } from 'lucide-react'
import { LEGAL_IDS } from '../../data/legal'
import { NAV_LINKS } from '../../data/navigation'
import { SERVICES } from '../../data/services'
import { useLanguage } from '../../i18n'
import { OPEN_CONSENT_EVENT } from '../../lib/consent'
import { pageUrl } from '../../lib/router'
import { SITE, TEL_LINK, cn, waLink } from '../../lib/site'
import { LogoLockup } from '../icons/Logo'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { CurrentYear } from '../ui/CurrentYear'
import { CONTAINER } from '../ui/Primitives'

const linkClass =
  'inline-flex items-center gap-2 text-muted transition-colors duration-200 outline-none hover:text-ink focus-visible:text-ink'

/** Pie de página. */
export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="tono-noche">
      <div className={cn(CONTAINER, 'grid gap-x-8 gap-y-10 py-14 md:grid-cols-12 lg:py-16')}>
        {/* Marca */}
        <div className="md:col-span-4">
          <a
            href="#inicio"
            aria-label={t.nav.home}
            className="inline-block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <LogoLockup markClassName="size-12 rounded-xl" animated={false} />
          </a>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
            {t.footer.about}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            <MapPin className="size-4 text-ink" aria-hidden="true" />
            {SITE.location}
          </p>
        </div>

        {/* Navegación */}
        <nav aria-label={t.footer.navLabel} className="md:col-span-2">
          <h2 className="text-sm font-semibold text-ink">{t.footer.navigation}</h2>
          <ul className="mt-4 text-[15px] max-md:columns-2 max-md:gap-x-8 [&>li]:mb-2.5 [&>li]:break-inside-avoid">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={linkClass}>
                  {t.nav.links[link.id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Servicios */}
        <div className="max-md:hidden md:col-span-3">
          <h2 className="text-sm font-semibold text-ink">{t.footer.services}</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href="#servicios" className={linkClass}>
                  {t.services.items[service.id].title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-ink">{t.footer.contact}</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <a
                href={waLink(t.messages.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-bold transition-colors duration-200 outline-none hover: focus-visible:ring-2 focus-visible:ring-ink"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                {t.footer.whatsapp(SITE.phoneDisplay)}
              </a>
            </li>
            <li>
              <a href={TEL_LINK} className={cn(linkClass, 'font-semibold text-ink')}>
                <Phone className="size-4 shrink-0 text-ink" aria-hidden="true" />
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
                <Globe className="size-4 shrink-0 text-ink" aria-hidden="true" />
                {SITE.domain}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Información legal y preferencias de cookies */}
      <div className="border-t border-line">
        <nav
          aria-label={t.footer.legalLabel}
          className={cn(CONTAINER, 'flex flex-wrap items-center justify-center gap-x-6 gap-y-3 py-5 text-sm')}
        >
          {LEGAL_IDS.map((id) => (
            <a key={id} href={pageUrl(id)} className={linkClass}>
              {t.legal[id].title}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
            className={cn(linkClass, 'cursor-pointer')}
          >
            {t.footer.cookiePreferences}
          </button>
        </nav>
      </div>

      <div className="border-t border-line">
        <div
          className={cn(
            CONTAINER,
            'flex flex-col items-center justify-between gap-2 py-6 text-center text-sm text-muted sm:flex-row sm:text-left',
          )}
        >
          <p>
            © <CurrentYear /> {SITE.name}
          </p>
          <p>{SITE.domain}</p>
        </div>
      </div>
    </footer>
  )
}
