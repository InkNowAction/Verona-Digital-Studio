import { useState, type CSSProperties } from 'react'
import { ADS_CALCULATOR } from '../../data/planes'
import { useLanguage } from '../../i18n'
import { CLIENTS_MAX, clientsToCover, money, parseMoney } from '../../lib/clientes'
import { cn, waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'

interface SliderProps {
  id: string
  label: string
  value: number
  range: { min: number; max: number; step: number }
  onChange: (value: number) => void
}

function Slider({ id, label, value, range, onChange }: SliderProps) {
  const { t } = useLanguage()
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-slate-200">
          {label}
        </label>
        <span className="text-lg font-bold text-white tabular-nums">{money(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        aria-valuetext={`${money(value)} ${t.calculator.perMonth}`}
        onChange={(event) => onChange(Number(event.target.value))}
        className="deslizador block h-9 w-full"
        style={{ '--lleno': `${((value - range.min) / (range.max - range.min)) * 100}%` } as CSSProperties}
      />
    </div>
  )
}

/** El gasto arriba y los clientes abajo, a la misma escala: se ve cómo lo cubren. */
function Balance({ google, management, client, clients }: Record<'google' | 'management' | 'client' | 'clients', number>) {
  const { t } = useLanguage()
  const total = google + management
  // Un cliente que deja muchísimo no encoge el gasto hasta hacerlo invisible.
  const covered = Math.min(client * clients, total * 2.5)
  const scale = 100 / Math.max(total, covered)

  const block = 'flex h-10 items-center justify-center overflow-hidden rounded-md text-sm font-bold tabular-nums transition-[width] duration-300 ease-out-strong'

  return (
    <div aria-hidden="true" className="text-sm font-semibold">
      <p>{t.calculator.pay}</p>
      <div className="mt-1 flex gap-1">
        <span className={`${block} bg-navy-950 text-white`} style={{ width: `${google * scale}%` }}>
          {total * scale > 35 && money(google)}
        </span>
        <span className={`${block} bg-navy-700 text-white`} style={{ width: `${management * scale}%` }}>
          {management * scale > 14 && money(management)}
        </span>
      </div>
      <div className="mt-1 flex gap-1" style={{ width: `${covered * scale}%` }}>
        {Array.from({ length: Math.min(clients, 30) }, (_, index) => (
          <span key={index} className={`${block} min-w-0 flex-1 bg-white text-navy-950`}>
            {clients <= 4 && money(client)}
          </span>
        ))}
      </div>
      <p className="mt-1">{t.calculator.earn(money(client))}</p>
    </div>
  )
}

/**
 * Calculadora de Google Ads: cuántos clientes al mes cubren el presupuesto y el manejo.
 * Los números viven solo en esta pantalla: no se guardan ni se envían hasta mandar el WhatsApp.
 */
export function AdsCalculator() {
  const { t } = useLanguage()
  const text = t.calculator
  const [typed, setTyped] = useState<string>(String(ADS_CALCULATOR.client))
  const [google, setGoogle] = useState<number>(ADS_CALCULATOR.google.start)
  const [management, setManagement] = useState<number>(ADS_CALCULATOR.management.start)

  const client = parseMoney(typed)
  const total = google + management
  const clients = clientsToCover(client, total)
  const tooMany = clients !== undefined && clients > CLIENTS_MAX
  const shown = Math.min(clients ?? 0, CLIENTS_MAX)
  const clientsText = `${tooMany ? `${text.moreThan.toLowerCase()} ` : ''}${shown} ${text.clients(shown)}`
  const message =
    client === undefined || clients === undefined
      ? text.messageEmpty(money(google), money(management))
      : text.message(money(client), money(google), money(management), clientsText)

  return (
    <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-800">
      <h2 className="text-balance px-5 pt-5 text-xl font-bold leading-tight tracking-tight text-white sm:px-7 sm:pt-7 lg:text-[1.75rem]">
        {text.title}
      </h2>

      <div className="grid md:mt-5 md:grid-cols-2">
        <div className="flex flex-col gap-2.5 px-5 py-4 sm:px-7 md:gap-5 md:py-5">
          <div>
            <label htmlFor="ganancia-cliente" className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm font-semibold text-slate-200">
              {text.client}
              <span className="text-xs font-medium text-slate-400">{text.clientHint}</span>
            </label>
            <div className="relative mt-1.5">
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-xl font-bold text-slate-400">
                $
              </span>
              <input
                id="ganancia-cliente"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                maxLength={10}
                value={typed}
                onChange={(event) => setTyped(event.target.value)}
                className="h-12 w-full rounded-xl border border-navy-500 bg-navy-950/80 pl-9 pr-4 text-xl font-bold text-white tabular-nums outline-none transition-[border-color,box-shadow] duration-200 hover:border-electric-400/60 focus:border-electric-400 focus:ring-4 focus:ring-electric-400/20"
              />
            </div>
          </div>
          <Slider id="presupuesto-google" label={text.google} value={google} range={ADS_CALCULATOR.google} onChange={setGoogle} />
          <Slider id="manejo-mensual" label={text.management} value={management} range={ADS_CALCULATOR.management} onChange={setManagement} />
        </div>

        <div className="flex flex-col justify-center gap-4 md:gap-7 bg-linear-to-br from-electric-400 to-sky-500 px-5 py-5 text-navy-950 sm:px-7 md:mr-5 md:rounded-2xl md:py-6">
          <div aria-live="polite">
            {clients === undefined ? (
              <>
                <p aria-hidden="true" className="text-7xl font-bold leading-[0.85] lg:text-8xl">
                  ?
                </p>
                <p className="mt-4 text-balance text-xl font-bold leading-snug">{text.empty}</p>
              </>
            ) : (
              <>
                <p className={cn('flex gap-3', tooMany ? 'flex-col' : 'items-end')}>
                  <span className="text-7xl font-bold leading-[0.85] tracking-[-0.05em] tabular-nums lg:text-8xl">
                    {tooMany && <span className="sr-only">{text.moreThan} </span>}
                    {shown}
                    {tooMany && <span aria-hidden="true">+</span>}
                  </span>
                  <span className="text-lg font-bold leading-tight">
                    {text.clients(shown)}
                    <span className="block font-semibold">{text.covers(money(total))}</span>
                  </span>
                </p>
                {tooMany && <p className="mt-4 text-base font-semibold leading-snug">{text.low}</p>}
              </>
            )}
          </div>
          {client !== undefined && clients !== undefined && !tooMany && (
            <Balance google={google} management={management} client={client} clients={clients} />
          )}
        </div>
      </div>

      <div className="px-5 py-5 sm:px-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <ActionLink variant="whatsapp" size="lg" external href={waLink(message)} className="shrink-0">
            <WhatsAppIcon className="size-5" />
            {text.cta}
          </ActionLink>
          <p className="text-pretty text-[15px] font-semibold leading-snug text-white">{text.disclaimer}</p>
        </div>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-400">{text.setup}</p>
      </div>
    </div>
  )
}
