import { ArrowRight } from 'lucide-react'
import { ADDON_IDS } from '../../data/addons'
import { useLanguage } from '../../i18n'
import { waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, SectionHeading } from '../ui/Primitives'

const COLUMN = 'pb-4 text-xs font-bold uppercase tracking-[0.18em] text-electric-400'

/**
 * Tabla de Add-ons. En computadora es una tabla; en celular cada fila se apila
 * como una tarjeta, sin scroll horizontal.
 */
export function Addons() {
  const { t } = useLanguage()

  return (
    <section
      id="addons"
      aria-labelledby="addons-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-navy-700/60 bg-navy-900/40 py-20 sm:py-24 lg:py-32"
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
          className="mt-12 rounded-2xl border border-navy-700/80 bg-navy-950/40 p-3 sm:p-5 lg:mt-16 lg:p-6"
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
                <th scope="col" className={COLUMN}>
                  {t.addons.colCta}
                </th>
              </tr>
            </thead>

            <tbody className="space-y-3 md:space-y-0">
              {ADDON_IDS.map((id) => {
                const addon = t.addons.items[id]

                return (
                  <tr
                    key={id}
                    className="block rounded-2xl border border-navy-700/80 bg-navy-800/70 p-5 backdrop-blur-md transition-colors duration-300 hover:border-electric-400/40 md:table-row md:rounded-none md:border-0 md:border-b md:border-navy-700/60 md:bg-transparent md:p-0 md:backdrop-blur-none"
                  >
                    <th
                      scope="row"
                      className="block text-base font-bold tracking-tight text-white md:table-cell md:py-5 md:pr-6 md:align-middle"
                    >
                      {addon.title}
                    </th>
                    <td className="mt-2 block max-w-xl text-sm leading-relaxed text-slate-400 md:table-cell md:py-5 md:pr-6 md:align-middle">
                      {addon.scope}
                    </td>
                    <td className="mt-4 block md:table-cell md:py-5 md:text-right md:align-middle">
                      {/* data-track-origin: registra que el clic vino de una fila de Add-ons */}
                      <ActionLink
                        size="sm"
                        external
                        href={waLink(addon.message)}
                        data-track-origin="addon_row"
                        className="w-full sm:w-auto"
                      >
                        <WhatsAppIcon className="size-4 text-whatsapp" />
                        {t.common.quote}
                        <ArrowRight
                          className="size-4 text-slate-500 transition-all duration-300 ease-out group-hover/btn:translate-x-1 group-hover/btn:text-white"
                          aria-hidden="true"
                        />
                      </ActionLink>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
