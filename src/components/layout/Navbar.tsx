import { useEffect, useState } from 'react'
import { ArrowRight, Menu, Phone, X } from 'lucide-react'
import { NAV_LINKS } from '../../data/navigation'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useScrolled } from '../../hooks/useScrolled'
import { SITE, TEL_LINK, cn, waLink } from '../../lib/site'
import { LogoLockup } from '../icons/Logo'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER } from '../ui/Primitives'

const SECTION_IDS: readonly string[] = NAV_LINKS.map((link) => link.id)

/** Menú fijo superior: logo, enlaces y botón de WhatsApp. */
export function Navbar() {
  const scrolled = useScrolled(16)
  const active = useScrollSpy(SECTION_IDS)
  const [open, setOpen] = useState(false)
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

  return (
    <>
      {/* Fondo oscuro detrás del menú: tocar afuera lo cierra */}
      {open ? (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
          onClick={closeMenu}
          aria-hidden="true"
        />
      ) : null}

    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
        scrolled || open
          ? 'border-navy-700/70 bg-navy-950/85 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-transparent bg-transparent',
      )}
    >
      <nav aria-label="Navegación principal" className={cn(CONTAINER, 'flex h-16 items-center justify-between gap-3 lg:h-[74px]')}>
        <a
          href="#inicio"
          aria-label={`${SITE.name} — ir al inicio`}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
        >
          <LogoLockup />
        </a>

        {/* Enlaces de escritorio */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative flex h-[74px] items-center px-3.5 text-sm font-semibold transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-electric-400',
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white',
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-3.5 bottom-0 h-0.5 rounded-full bg-electric-400 shadow-[0_0_12px_rgba(0,212,255,0.9)] transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <ActionLink
            variant="whatsapp"
            size="sm"
            external
            href={waLink()}
            className="max-sm:hidden"
          >
            <WhatsAppIcon className="size-4" />
            Cotizar por WhatsApp
          </ActionLink>

          {/* En pantallas pequeñas, el botón se reduce a un icono */}
          <ActionLink
            variant="whatsapp"
            size="icon"
            external
            href={waLink()}
            aria-label="Cotizar por WhatsApp"
            className="sm:hidden"
          >
            <WhatsAppIcon className="size-5" />
          </ActionLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-navy-500 bg-white/[0.04] text-white transition-colors duration-200 outline-none hover:border-electric-400/60 hover:bg-electric-400/10 focus-visible:ring-2 focus-visible:ring-electric-400 active:scale-95 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        inert={!open}
        onClick={(event) => event.stopPropagation()}
        className={cn(
          'relative z-50 overflow-hidden transition-[max-height,opacity] duration-300 ease-out lg:hidden',
          open ? 'max-h-[calc(100dvh-4rem)] opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <div
          className={cn(
            CONTAINER,
            'max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-navy-700/70 pb-6 pt-2',
          )}
        >
          <ul>
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'flex items-center justify-between border-b border-navy-700/60 py-3.5 text-lg font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-electric-400',
                      isActive ? 'text-electric-400' : 'text-slate-200 hover:text-white',
                    )}
                  >
                    {link.label}
                    <ArrowRight className="size-4 text-slate-500" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mt-6 grid gap-3">
            <ActionLink
              variant="whatsapp"
              size="lg"
              external
              href={waLink()}
              onClick={() => setOpen(false)}
              className="w-full"
            >
              <WhatsAppIcon className="size-5" />
              Cotizar por WhatsApp
            </ActionLink>
            <ActionLink size="lg" href={TEL_LINK} onClick={() => setOpen(false)} className="w-full">
              <Phone className="size-4" aria-hidden="true" />
              Llamar al {SITE.phoneDisplay}
            </ActionLink>
          </div>
        </div>
      </div>
    </header>
    </>
  )
}
