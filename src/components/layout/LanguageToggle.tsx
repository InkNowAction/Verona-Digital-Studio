import { useLanguage } from '../../i18n'
import type { Language } from '../../i18n/translations'
import { cn } from '../../lib/site'

const OPTION =
  'h-10 min-w-11 cursor-pointer max-lg:h-11 rounded-full px-3 text-xs font-bold max-sm:text-[15px] tracking-[0.08em] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-electric-400'

const LANGUAGES: readonly Language[] = ['es', 'en']

/** Selector completo "ES | EN": barra desde tablet y menú del celular. */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        'inline-flex rounded-full border border-navy-500 bg-white/[0.04] p-0.5',
        className,
      )}
    >
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={lang === option}
          onClick={() => setLang(option)}
          className={cn(
            OPTION,
            lang === option ? 'bg-electric-400 text-navy-950' : 'text-slate-300 hover:text-white',
          )}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

/** Botón compacto para la barra del celular: muestra el idioma al que cambiaría. */
export function LanguageToggleCompact({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()
  const next: Language = lang === 'es' ? 'en' : 'es'

  return (
    <button
      type="button"
      aria-label={next === 'en' ? t.nav.switchToEn : t.nav.switchToEs}
      onClick={() => setLang(next)}
      className={cn(
        'grid size-11 cursor-pointer place-items-center rounded-full border border-navy-500 bg-white/[0.04] text-xs font-bold tracking-[0.08em] text-white outline-none transition-[color,background-color,border-color,translate,scale] duration-200 ease-out-strong active:duration-[160ms] hover:border-electric-400/60 hover:bg-electric-400/10 focus-visible:ring-2 focus-visible:ring-electric-400 active:scale-95',
        className,
      )}
    >
      {next.toUpperCase()}
    </button>
  )
}
