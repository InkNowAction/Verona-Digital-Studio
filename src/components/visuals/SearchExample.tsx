import { Globe, Phone, Search } from 'lucide-react'
import { useLanguage } from '../../i18n'

/** Celular con una búsqueda de ejemplo y el anuncio arriba. Es ilustrativo: lo dice al pie. */
export function SearchExample() {
  const { t } = useLanguage()
  const text = t.pages.adsHero.example

  return (
    <figure className="mx-auto w-full max-w-[380px]">
      <div
        role="img"
        aria-label={text.alt}
        className="rounded-t-[2.4rem] border-[6px] border-b-0 border-navy-600 bg-navy-950 px-4 pt-4 shadow-[0_30px_70px_-30px_rgba(0,212,255,0.45)] [mask-image:linear-gradient(to_bottom,#000_78%,transparent)] sm:px-5"
      >
        <div aria-hidden="true">
          <span className="mx-auto block h-1.5 w-16 rounded-full bg-navy-600" />

          <div className="mt-5 flex items-center gap-3 rounded-full border border-white/15 bg-navy-800 px-4 py-3 text-[15px] font-medium text-white">
            <Search className="size-4 shrink-0 text-electric-400" />
            <span className="min-w-0">{text.query}</span>
          </div>

          <div className="mt-4 rounded-2xl bg-white p-4 text-navy-950">
            <p className="text-xs font-bold text-slate-600">{text.sponsored}</p>
            <p className="mt-2 text-xl font-bold leading-snug tracking-tight">{text.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{text.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm font-bold">
              <span className="flex items-center justify-center gap-2 rounded-full bg-electric-400 px-3 py-2.5">
                <Phone className="size-4 shrink-0" />
                {text.call}
              </span>
              <span className="flex items-center justify-center gap-2 rounded-full border border-slate-300 px-3 py-2.5">
                <Globe className="size-4 shrink-0" />
                {text.site}
              </span>
            </div>
          </div>

          {/* Los demás resultados, por debajo del anuncio */}
          {[0, 1].map((row) => (
            <div key={row} className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              <span className="block h-3 w-3/5 rounded-full bg-navy-600" />
              <span className="block h-2 w-full rounded-full bg-navy-700" />
              <span className="block h-2 w-4/5 rounded-full bg-navy-700" />
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-1 text-center text-sm text-slate-400">{text.caption}</figcaption>
    </figure>
  )
}
