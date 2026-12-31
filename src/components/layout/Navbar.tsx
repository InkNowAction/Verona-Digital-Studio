import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { NAV_IDS, NAV_SECTIONS, activeNav, navHref } from '../../data/navigation'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useScrolled } from '../../hooks/useScrolled'
import { useLanguage } from '../../i18n'
import { currentPage, homeUrl, isBilingualPage } from '../../lib/router'
import { TEL_LINK, cn, waLink } from '../../lib/site'
import { LogoLockup } from '../icons/Logo'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { LanguageToggle, LanguageToggleCompact } from './LanguageToggle'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER } from '../ui/Primitives'

/** Menú fijo superior: logo, enlaces y botón de WhatsApp. */
export function Navbar() {
  const scrolled = useScrolled(16)
  const active = activeNav(useScrollSpy(NAV_SECTIONS))
  const [open, setOpen] = useState(false)
  const { lang, t } = useLanguage()
  useLockBodyScroll(open)

  // Cierra el menú móvil al pasar a tamaño de escritorio.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onChange = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  // Tecla Esc: cierra el menú móvil.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const closeMenu = () => setOpen(false)

  // Enlaces del panel de celular: los de escritorio más Inicio, que ahí no tiene otro nombre que el logo.
  const mobileLinks = [
    {
      id: 'inicio',
      href: currentPage() === 'inicio' ? '#inicio' : homeUrl(lang),
      label: t.nav.homeLink,
      isActive: active === 'inicio' && isBilingualPage(),
    },
    ...NAV_IDS.map((id) => ({ id, href: navHref(id, lang), label: t.nav.links[id], isActive: active === id })),
  ]

  return (
    <>
      {/* Fondo oscuro detrás del menú: tocar afuera lo cierra. Queda montado (invisible) para que
          entre y salga a la vez que el panel. */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={cn(
          'fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-[opacity,visibility] ease-out-strong',
          open ? 'visible opacity-100 duration-150' : 'invisible opacity-0 duration-100',
        )}
      />

    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
        scrolled || open
          ? 'border-navy-700/70 bg-navy-950/85 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-transparent bg-transparent',
      )}
    >
      <nav aria-label={t.nav.label} className={cn(CONTAINER, 'flex h-16 items-center justify-between gap-3 lg:h-[74px]')}>
        <a
          href={currentPage() === 'inicio' ? '#inicio' : homeUrl(lang)}
          aria-label={t.nav.home}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
        >
          <LogoLockup />
        </a>

        {/* Enlaces de escritorio. Hasta xl llevan px-3, para no apretar el logo a 1024 px. */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_IDS.map((id) => {
            const isActive = active === id
            return (
              <li key={id}>
                <a
                  href={navHref(id, lang)}
                  aria-current={isActive ? (id === currentPage() ? 'page' : 'true') : undefined}
                  className={cn(
                    'relative flex h-[74px] items-center px-3 text-sm font-semibold xl:px-3.5 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-electric-400',
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white',
                  )}
                >
                  {t.nav.links[id]}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-3 bottom-0 h-0.5 xl:inset-x-3.5 rounded-full bg-electric-400 shadow-[0_0_12px_rgba(0,212,255,0.9)] transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Idioma: botón compacto en celular; selector "ES | EN" desde tablet.
              Ojo: LanguageToggle y ActionLink ya traen `inline-flex` en sus clases y en el CSS compilado
              `.inline-flex` queda después de `.hidden`, así que un `hidden` suelto no los oculta
              (así salían duplicados en el celular). Para ocultarlos se usa `max-*:hidden`. */}
          <LanguageToggleCompact className="hidden min-[360px]:grid sm:hidden" />
          <LanguageToggle className="max-sm:hidden" />

          {/* En pantallas medianas el botón de WhatsApp se reduce a un icono para que quepa todo */}
          <ActionLink
            variant="whatsapp"
            size="icon"
            external
            href={waLink(t.messages.default)}
            aria-label={t.nav.quote}
            className="max-lg:hidden xl:hidden"
          >
            <WhatsAppIcon className="size-5" />
          </ActionLink>

          <ActionLink
            variant="whatsapp"
            size="sm"
            external
            href={waLink(t.messages.default)}
            className={cn('max-lg:min-h-11! max-sm:hidden whitespace-nowrap lg:hidden xl:inline-flex', open && 'max-lg:hidden')}
          >
            <WhatsAppIcon className="size-4" />
            {t.nav.quote}
          </ActionLink>

          {/* En pantallas pequeñas, el botón se reduce a un icono. Con el menú abierto se quita, porque el
              panel trae el suyo; la X no se mueve: está pegada a la derecha. */}
          <ActionLink
            variant="whatsapp"
            size="icon"
            external
            href={waLink(t.messages.default)}
            aria-label={t.nav.quote}
            className={open ? 'hidden!' : 'size-11! sm:hidden'}
          >
            <WhatsAppIcon className="size-5" />
          </ActionLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-navy-500 bg-white/[0.04] text-white transition-[color,background-color,border-color,translate,scale] duration-200 ease-out-strong active:duration-[160ms] outline-none hover:border-electric-400/60 hover:bg-electric-400/10 focus-visible:ring-2 focus-visible:ring-electric-400 active:scale-95 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Menú móvil: entra y sale con translate + opacity (150 ms al abrir, 100 ms al cerrar). Va en
          posición absoluta para que, cerrado, no estire el header ni pinte su fondo sobre la página. */}
      <div
        id="menu-movil"
        inert={!open}
        onClick={(event) => event.stopPropagation()}
        className={cn(
          'absolute inset-x-0 top-full z-50 border-t border-navy-700/70 bg-navy-950 transition-[translate,opacity,visibility] ease-out-strong lg:hidden',
          open ? 'visible translate-y-0 opacity-100 duration-150' : 'invisible -translate-y-2 opacity-0 duration-100',
        )}
      >
        <div
          className={cn(
            CONTAINER,
            'max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain px-2! pb-5 pt-3 sm:px-5! [@media(max-height:600px)]:pb-4 [@media(max-height:600px)]:pt-2',
          )}
        >
          {/* En pantallas bajas (celular acostado o muy pequeño) los enlaces van en dos columnas, para que
              WhatsApp y el teléfono se vean sin deslizar. */}
          <ul className="grid gap-x-3 [@media(max-height:600px)]:grid-cols-2">
            {mobileLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={link.isActive ? (link.id === currentPage() ? 'page' : 'true') : undefined}
                  className={cn(
                    'flex min-h-13 items-center gap-3 rounded-xl px-3 text-lg font-semibold outline-none transition-colors active:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-electric-400 [@media(max-height:600px)]:min-h-12 [@media(max-height:600px)]:px-3 [@media(max-height:600px)]:text-base',
                    link.isActive ? 'bg-electric-400/10 text-electric-400' : 'text-white hover:bg-white/[0.05]',
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mx-3 mt-4 grid gap-3 border-t border-navy-700/60 pt-4 sm:grid-cols-2 [@media(max-height:600px)]:mt-3 [@media(max-height:600px)]:gap-2 [@media(max-height:600px)]:pt-3">
            <ActionLink variant="whatsapp" external href={waLink(t.messages.default)} onClick={closeMenu} className="w-full px-4!">
              <WhatsAppIcon className="size-5 shrink-0" />
              {t.nav.quote}
            </ActionLink>
            <ActionLink href={TEL_LINK} onClick={closeMenu} className="w-full px-4!">
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              {t.nav.call}
            </ActionLink>
          </div>

          {/* Idioma dentro del menú: solo debajo de 360 px, donde el botón compacto de la barra no cabe */}
          <div className="mx-3 mt-3 flex items-center justify-between gap-4 min-[360px]:hidden">
            <p className="text-sm font-semibold text-slate-300">{t.nav.language}</p>
            <LanguageToggle />
          </div>
        </div>
      </div>
    </header>
    </>
  )
}
