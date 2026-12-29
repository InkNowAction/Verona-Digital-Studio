import { Check, Plus } from 'lucide-react'
import { ADDONS } from '../../data/addons'
import { useLanguage } from '../../i18n'
import { cn, waLink } from '../../lib/site'
import { clearAddons, isAddonSelected, toggleAddon, useSelectedAddons } from '../../lib/selected-addons'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, SECTION, SectionHeading } from '../ui/Primitives'

const COLUMN = 'pb-4 text-sm font-semibold text-ink'
const CHIP =
  'rounded-lg border border-line bg-field px-3 py-1 text-xs font-semibold text-ink'
/** Precio de un extra puntual (ej.: '+$300'). */
const PRICE =
  'rounded-lg border border-line px-2.5 py-0.5 text-xs font-bold text-ink tabular-nums'
/** Precio de un servicio mensual (ej.: '$49 – $99 / mes'): en cian, para no confundirlo con los extras. */
const PRICE_MONTHLY =
  'whitespace-nowrap rounded-lg border border-ink/50 bg-ink/10 px-2.5 py-0.5 text-xs font-bold text-ink tabular-nums'

/**
 * Tabla de Add-ons. En computadora es una tabla; en celular cada fila se apila
 * como una tarjeta, sin scroll horizontal. Cada mejora se puede marcar, y las
 * marcadas aparecen en el formulario de contacto.
 */
export function Addons() {
  const { t } = useLanguage()
  const selected = useSelectedAddons()

  return (
    <section
      id="addons"
      aria-labelledby="addons-titulo"
      className={cn('tono-menta', SECTION)}
    >

      <div className={CONTAINER}>
        <SectionHeading
          id="addons-titulo"
          title={
            <>
              {t.addons.titleA} {t.addons.titleB}
            </>
          }
          lead={t.addons.lead}
        />

        <div
          data-reveal="fade"
          className="mt-12 md:rounded-2xl md:border md:border-line md:bg-field md:p-5 lg:mt-16 lg:p-6"
        >
          <table className="w-full border-separate border-spacing-0 text-left">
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

            <tbody className="space-y-3 md:space-y-0">
              {ADDONS.map((addon) => {
                const text = t.addons.items[addon.id]
                const isSelected = isAddonSelected(addon.id)

                return (
                  <tr
                    key={addon.id}
                    className="block rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-ink/50 md:table-row md:rounded-none md:border-0 md:border-b md:bg-transparent md:p-0"
                  >
                    <th
                      scope="row"
                      className="block md:table-cell md:py-5 md:pr-6 md:align-middle"
                    >
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="text-base font-bold tracking-tight text-ink">{text.title}</span>
                        {addon.price ? (
                          <span className={addon.monthly ? PRICE_MONTHLY : PRICE}>
                            {addon.monthly ? `${addon.price} ${t.addons.perMonth}` : addon.price}
                          </span>
                        ) : null}
                      </span>
                    </th>
                    <td className="mt-2 block max-w-xl text-sm leading-relaxed text-muted md:table-cell md:py-5 md:pr-6 md:align-middle">
                      {text.scope}
                    </td>
                    <td className="mt-4 block md:table-cell md:py-5 md:text-right md:align-middle">
                      <span className="flex items-center gap-2 md:justify-end">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleAddon(addon.id)}
                          className={cn(
                            'inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-bold outline-none transition-[color,background-color,border-color,translate,scale] duration-200 ease-out-strong active:duration-[160ms] focus-visible:ring-2 focus-visible:ring-ink active:scale-95',
                            isSelected
                              ? 'border-ink bg-ink text-page'
                              : 'border-line text-ink hover:border-ink/50 hover:bg-ink/10',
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
                          className="shrink-0"
                        >
                          <WhatsAppIcon className="size-4" />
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
          className="mt-6 rounded-2xl border border-line bg-field p-5 sm:p-6"
        >
          <p className="text-sm font-semibold text-ink">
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
                  className="rounded-full text-sm font-bold text-ink outline-none underline underline-offset-4 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink"
                >
                  {t.addons.toForm}
                </a>
                <button
                  type="button"
                  onClick={clearAddons}
                  className="cursor-pointer rounded text-sm font-semibold text-muted outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-ink"
                >
                  {t.addons.clear}
                </button>
              </div>
            </>
          ) : (
            <p className="mt-3 text-sm text-muted">{t.addons.selectedNone}</p>
          )}
        </div>
      </div>
    </section>
  )
}
