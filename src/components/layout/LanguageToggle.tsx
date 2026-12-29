import { useLanguage } from '../../i18n'
import type { Language } from '../../i18n/translations'
import { cn } from '../../lib/site'

const OPTION =
  'h-10 min-w-11 cursor-pointer rounded-full px-3 text-xs font-bold tracking-[0.08em] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ink'

const LANGUAGES: readonly Language[] = ['es', 'en']

/** Selector completo "ES | EN": barra desde tablet y menú del celular. */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        'inline-flex rounded-full border border-line bg-transparent p-0.5',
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
            lang === option ? 'bg-ink text-on-action' : 'text-ink hover:text-ink',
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
        'grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-transparent text-xs font-bold tracking-[0.08em] text-ink outline-none transition-[color,background-color,border-color,translate,scale] duration-200 ease-out-strong active:duration-[160ms] hover:border-ink hover:bg-ink focus-visible:ring-2 focus-visible:ring-ink active:scale-95',
        className,
      )}
    >
      {next.toUpperCase()}
    </button>
  )
}
