import { useState } from 'react'
import { Check, ChevronDown, Plus } from 'lucide-react'
import { ADDONS } from '../../data/addons'
import { useLanguage } from '../../i18n'
import type { AddonId } from '../../i18n/parts/addons'
import { cn, waLink } from '../../lib/site'
import { clearAddons, isAddonSelected, toggleAddon, useSelectedAddons } from '../../lib/selected-addons'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, SectionHeading } from '../ui/Primitives'

const COLUMN = 'pb-4 text-xs font-bold uppercase tracking-[0.18em] text-electric-400'
const CHIP =
  'rounded-full border border-navy-600 bg-navy-950/50 px-3 py-1 text-xs font-semibold text-slate-200'
/** Precio de un extra puntual (ej.: '+$300'). */
const PRICE =
  'rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-bold text-slate-200 tabular-nums'
/** Precio de un servicio mensual (ej.: '$49 – $99 / mes'): en cian, para no confundirlo con los extras. */
const PRICE_MONTHLY =
  'whitespace-nowrap rounded-full border border-electric-400/40 bg-electric-400/10 px-2.5 py-0.5 text-xs font-bold text-electric-300 tabular-nums'

/**
 * Tabla de Add-ons. En computadora es una tabla; en celular, una lista cerrada: se ven el nombre, el
 * precio y "Agregar", y al tocar el nombre se abre lo que incluye. Cada mejora se puede marcar, y las
 * marcadas aparecen en el formulario de contacto.
 */
export function Addons() {
  const { t } = useLanguage()
  const selected = useSelectedAddons()
  // Fila abierta en celular. En computadora la explicación siempre se ve.
  const [open, setOpen] = useState<AddonId | null>(null)

  return (
    <section
      id="addons"
      aria-labelledby="addons-titulo"
      className="relative isolate -scroll-mt-10 overflow-hidden bg-navy-900/40 py-14 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-8%] top-[-10%] size-[520px] rounded-full bg-sky-500/[0.09] blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-8%] size-[520px] rounded-full bg-electric-400/[0.08] blur-[150px]" />
      </div>

      <div className={CONTAINER}>
        <SectionHeading
          id="addons-titulo"
          eyebrow={t.addons.eyebrow}
          title={
            <>
              {t.addons.titleA} <span className="text-gradient">{t.addons.titleB}</span>
            </>
          }
          lead={t.addons.lead}
        />

        <div
          data-reveal="fade"
          className="mt-8 border-t border-white/10 md:mt-12 md:rounded-2xl md:border md:bg-navy-950/40 md:p-5 lg:mt-16 lg:p-6"
        >
          <table className="block w-full border-separate md:table border-spacing-0 text-left">
            <thead className="hidden md:table-header-group">
              <tr>
                <th scope="col" className={`${COLUMN} pr-6`}>
                  {t.addons.colName}
                </th>
                <th scope="col" className={`${COLUMN} pr-6`}>
                  {t.addons.colScope}
                </th>
                <th scope="col" className={COLUMN} />
              </tr>
            </thead>

            <tbody className="block md:table-row-group">
              {ADDONS.map((addon) => {
                const text = t.addons.items[addon.id]
                const isSelected = isAddonSelected(addon.id)
                const isOpen = open === addon.id

                return (
                  <tr
                    key={addon.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-white/10 py-2 md:table-row md:border-0 md:py-0"
                  >
                    <th
                      scope="row"
                      className="block md:table-cell md:py-5 md:pr-6 md:align-middle"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`mejora-${addon.id}`}
                        onClick={() => setOpen(isOpen ? null : addon.id)}
                        className="flex min-h-12 w-full cursor-pointer items-center gap-2.5 rounded-lg py-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-electric-400 md:hidden"
                      >
                        <ChevronDown
                          className={cn(
                            'size-5 shrink-0 text-electric-400 transition-transform duration-200 ease-out',
                            isOpen && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block text-[15px] font-bold leading-snug tracking-tight text-white">
                            {text.title}
                          </span>
                          {addon.price ? (
                            <span
                              className={cn(
                                'mt-0.5 block text-sm font-semibold tabular-nums',
                                addon.monthly ? 'text-electric-300' : 'text-slate-300',
                              )}
                            >
                              {addon.monthly ? `${addon.price} ${t.addons.perMonth}` : addon.price}
                            </span>
                          ) : null}
                        </span>
                      </button>
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 max-md:hidden">
                        <span className="text-base font-bold tracking-tight text-white">{text.title}</span>
                        {addon.price ? (
                          <span className={addon.monthly ? PRICE_MONTHLY : PRICE}>
                            {addon.monthly ? `${addon.price} ${t.addons.perMonth}` : addon.price}
                          </span>
                        ) : null}
                      </span>
                    </th>
                    <td
                      id={`mejora-${addon.id}`}
                      className={cn(
                        'col-span-2 row-start-2 block max-w-xl pb-3 pl-[1.875rem] text-[15px] leading-relaxed text-slate-300 md:table-cell md:py-5 md:pl-0 md:pr-6 md:align-middle md:text-sm md:text-slate-400',
                        !isOpen && 'max-md:hidden',
                      )}
                    >
                      {text.scope}
                    </td>
                    <td className="col-start-2 row-start-1 block md:table-cell md:py-5 md:text-right md:align-middle">
                      <span className="flex items-center gap-2 md:justify-end">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleAddon(addon.id)}
                          className={cn(
                            'inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-bold outline-none transition-[color,background-color,border-color,translate,scale] duration-200 ease-out-strong active:duration-[160ms] focus-visible:ring-2 focus-visible:ring-electric-400 active:scale-95',
                            isSelected
                              ? 'border-electric-400 bg-electric-400 text-navy-950'
                              : 'border-white/20 bg-white/[0.04] text-white hover:border-white/35 hover:bg-white/[0.07]',
                          )}
                        >
                          {isSelected ? (
                            <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
                          ) : (
                            <Plus className="size-4" aria-hidden="true" />
                          )}
                          {isSelected ? t.addons.added : t.addons.add}
                        </button>
                        {/* data-track-origin: registra que el clic vino de una fila de Add-ons */}
                        <ActionLink
                          size="icon"
                          external
                          href={waLink(text.message)}
                          aria-label={t.addons.quoteOnWa}
                          data-track-origin="addon_row"
                          className="shrink-0 max-md:hidden!"
                        >
                          <WhatsAppIcon className="size-4 text-whatsapp" />
                        </ActionLink>
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Resumen de lo marcado */}
        <div
          data-reveal="fade"
          className="mt-6 rounded-2xl border border-white/10 bg-navy-950/40 p-5 sm:p-6"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-electric-400">
            {t.addons.selectedLead}
          </p>
          {selected.length > 0 ? (
            <>
              <ul className="mt-3 flex flex-wrap gap-2">
                {selected.map((id) => (
                  <li key={id} className={CHIP}>
                    {t.addons.items[id].title}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#contacto"
                  className="rounded-full text-sm font-bold text-electric-400 outline-none underline underline-offset-4 hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-electric-400"
                >
                  {t.addons.toForm}
                </a>
                <button
                  type="button"
                  onClick={clearAddons}
                  className="cursor-pointer rounded text-sm font-semibold text-slate-400 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400"
                >
                  {t.addons.clear}
                </button>
              </div>
            </>
          ) : (
            <p className="mt-3 text-sm text-slate-400">{t.addons.selectedNone}</p>
          )}
        </div>
      </div>
    </section>
  )
}
