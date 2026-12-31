import { Globe, MapPin, Phone } from 'lucide-react'
import { LEGAL_IDS } from '../../data/legal'
import { NAV_IDS, navHref } from '../../data/navigation'
import { SERVICES } from '../../data/services'
import { useLanguage } from '../../i18n'
import { OPEN_CONSENT_EVENT } from '../../lib/consent'
import { currentPage, homeUrl, linkTo, pageUrl } from '../../lib/router'
import { SITE, TEL_LINK, cn, waLink } from '../../lib/site'
import { LogoLockup } from '../icons/Logo'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { CurrentYear } from '../ui/CurrentYear'
import { CONTAINER } from '../ui/Primitives'

const linkClass =
  'inline-flex items-center gap-2 text-slate-400 rounded-sm transition-colors duration-200 outline-none hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950'

/** Pie de página. */
export function Footer() {
  const { lang, t } = useLanguage()

  return (
    <footer className="relative border-t border-navy-700/70 bg-navy-950">
      <div className={cn(CONTAINER, 'grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-12 md:gap-x-8 lg:py-16')}>
        {/* Marca */}
        <div className="max-md:col-span-2 md:col-span-4">
          <a
            href={currentPage() === 'inicio' ? '#inicio' : homeUrl(lang)}
            aria-label={t.nav.home}
            className="inline-block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
          >
            <LogoLockup markClassName="size-12 rounded-xl" animated={false} />
          </a>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-slate-400">
            {t.footer.about}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-300">
            <MapPin className="size-4 text-electric-400" aria-hidden="true" />
            {SITE.location}
          </p>
        </div>

        {/* Navegación */}
        <nav aria-label={t.footer.navLabel} className="md:col-span-2">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">{t.footer.navigation}</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a href={navHref(id, lang)} className={linkClass}>
                  {t.nav.links[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Servicios */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">{t.footer.services}</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href={linkTo('paginas-web', lang, 'servicios')} className={linkClass}>
                  {t.services.items[service.id].title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div className="max-md:col-span-2 md:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white">{t.footer.contact}</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <a
                href={waLink(t.messages.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-bold text-whatsapp transition-colors duration-200 outline-none hover:text-whatsapp-400 focus-visible:ring-2 focus-visible:ring-electric-400"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                {t.footer.whatsapp(SITE.phoneDisplay)}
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

      {/* Información legal y preferencias de cookies */}
      <div className="border-t border-navy-700/60">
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

      <div className="border-t border-navy-700/60">
        <div
          className={cn(
            CONTAINER,
            'flex flex-col items-center justify-between gap-2 py-6 text-center text-sm text-slate-400 sm:flex-row sm:text-left',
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
