import { useEffect, useState } from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import { NAME_MAX, TRADES, tradeFromUrl } from '../../data/oficios'
import { PACKAGES } from '../../data/paquetes'
import { useLanguage } from '../../i18n'
import type { TradeId } from '../../i18n/parts/enganche'
import { linkTo } from '../../lib/router'
import { TEL_LINK, cn, waLink } from '../../lib/site'
import { LeadForm } from '../LeadForm'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { EnglishNotice } from '../ui/EnglishNotice'
import { CONTAINER } from '../ui/Primitives'
import { SitePreview } from '../visuals/SitePreview'

/**
 * Inicio: el visitante escribe el nombre de su negocio, elige su oficio y ve su web en el celular.
 * El nombre vive solo en esta pantalla: no se guarda ni se envía hasta que la persona manda el WhatsApp.
 *
 * En celular: título → nombre y oficio → celular → botones → formulario corto.
 */
export function Hero() {
  const { lang, t } = useLanguage()
  const [name, setName] = useState('')
  const [trade, setTrade] = useState<TradeId>(TRADES[0])
  const text = t.hook
  const cleanName = name.replace(/\s+/g, ' ').trim()

  // Enlaces de los SMS: ?oficio=techos. Va después de pintar para que coincida con el HTML ya generado.
  useEffect(() => {
    const fromUrl = tradeFromUrl(window.location.search)
    if (fromUrl) setTrade(fromUrl)
  }, [])

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative isolate overflow-hidden pb-14 pt-[4.75rem] sm:pt-28 lg:pb-20 lg:pt-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-fade absolute inset-0" />
        <div className="absolute right-[-6%] top-[8%] size-[620px] rounded-full bg-electric-400/[0.12] blur-[130px]" />
      </div>

      <div className={cn(CONTAINER, 'grid gap-x-12 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr]')}>
        {/* Título y controles */}
        <div className="flex flex-col lg:col-span-7 lg:row-start-2">
          <EnglishNotice />
          <h1
            id="inicio-titulo"
            className="text-balance text-[clamp(1.75rem,8vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white lg:text-[clamp(3rem,4.7vw,4.25rem)]"
          >
            {text.titleA} <span className="text-gradient -mb-[0.14em] block pb-[0.14em]">
              {text.titleB} <span className="block">{text.titleC}</span>
            </span>
          </h1>
          <p className="mt-2 text-pretty text-[15px] leading-snug text-slate-300 sm:text-lg lg:mt-5 lg:text-xl">
            {text.lead(PACKAGES[0].price)}
          </p>

          <div className="mt-3 max-w-xl lg:mt-8">
            <label htmlFor="negocio-ejemplo" className="mb-1.5 block text-sm font-semibold text-slate-200">
              {text.nameLabel}
            </label>
            <input
              id="negocio-ejemplo"
              type="text"
              value={name}
              maxLength={NAME_MAX}
              autoComplete="off"
              autoCapitalize="words"
              spellCheck={false}
              enterKeyHint="done"
              placeholder={text.namePlaceholder}
              onChange={(event) => setName(event.target.value.slice(0, NAME_MAX))}
              onKeyDown={(event) => {
                if (event.key === 'Enter') event.currentTarget.blur()
              }}
              className="h-12 w-full rounded-xl border border-navy-500 bg-navy-950/80 px-4 text-base font-semibold text-white outline-none transition-[border-color,box-shadow] duration-200 placeholder:font-normal placeholder:text-slate-400 hover:border-electric-400/60 focus:border-electric-400 focus:ring-4 focus:ring-electric-400/20 lg:h-14 lg:text-lg"
            />

            <fieldset className="mt-2.5 lg:mt-4">
              <legend className="sr-only">{text.tradeLabel}</legend>
              <div className="grid grid-cols-3 gap-2">
                {TRADES.map((id) => (
                  <label
                    key={id}
                    className={cn(
                      'flex min-h-11 cursor-pointer select-none items-center justify-center rounded-xl border px-1.5 text-center text-sm font-bold transition-[background-color,border-color,color,scale] duration-200 ease-out-strong has-focus-visible:ring-2 has-focus-visible:ring-electric-400 has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-navy-950 motion-safe:active:scale-[0.97] lg:min-h-12 lg:text-base',
                      trade === id
                        ? 'border-electric-400 bg-electric-400 text-navy-950'
                        : 'border-white/20 bg-navy-900 text-white hover:border-white/40',
                    )}
                  >
                    <input
                      type="radio"
                      name="oficio-ejemplo"
                      value={id}
                      checked={trade === id}
                      onChange={() => setTrade(id)}
                      className="sr-only"
                    />
                    {text.trades[id].name}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        {/* La web de ejemplo. En celular se ve la parte de arriba; en escritorio, el celular entero */}
        <div className="mt-3 lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-center">
          <p className="mb-2 text-center text-[13px] font-semibold text-slate-300">{text.example}</p>
          <div className="mx-auto h-[360px] w-[min(100%,300px)] overflow-hidden rounded-t-[2.6rem] max-lg:[mask-image:linear-gradient(to_bottom,#000_91%,transparent)] lg:h-auto lg:w-[320px] lg:overflow-visible">
            <SitePreview trade={trade} name={cleanName} />
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-1 lg:col-span-7 lg:row-start-3 lg:mt-7">
          <div className="flex flex-col gap-3 sm:flex-row lg:max-w-xl">
            <ActionLink
              variant="whatsapp"
              size="lg"
              external
              href={waLink(text.message(cleanName, text.trades[trade].name.toLowerCase()))}
            >
              <WhatsAppIcon className="size-5" />
              {text.cta}
            </ActionLink>
            <ActionLink size="lg" href={TEL_LINK}>
              <Phone className="size-4" aria-hidden="true" />
              {t.nav.call}
            </ActionLink>
          </div>
          <a
            href={`${linkTo('demos', lang)}?oficio=${trade}`}
            className="group mt-2 flex min-h-11 items-center justify-center gap-2 rounded text-[15px] font-bold text-electric-400 outline-none hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-electric-400 sm:inline-flex"
          >
            {text.demo(text.trades[trade].name.toLowerCase())}
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <div className="mt-8 max-w-xl border-t border-white/10 pt-6">
            <p className="text-pretty text-lg font-bold leading-snug text-white">
              {t.hero.titleA} {t.hero.titleAccent}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{t.hero.mobileFirst}</p>
            <a
              href="#portafolio"
              className="group mt-2 inline-flex min-h-11 items-center gap-2 rounded text-[15px] font-bold text-electric-400 outline-none hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-electric-400"
            >
              {t.hero.projects}
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Formulario corto: solo en celular y tableta */}
          <div className="mt-5 lg:hidden">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  )
}
