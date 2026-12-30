import { useLanguage } from '../../i18n'
import { pageUrl } from '../../lib/router'

/**
 * Enlace a la política de privacidad, debajo de cada formulario. Se abre en otra pestaña para no
 * perder lo escrito; por eso lleva el idioma en la dirección.
 */
export function PrivacyNote() {
  const { lang, t } = useLanguage()

  return (
    <p className="mt-1.5 text-center text-xs leading-relaxed text-slate-400">
      {t.common.privacyLead}{' '}
      <a
        href={`${pageUrl('privacidad')}?lang=${lang}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm font-semibold text-electric-400 underline underline-offset-4 outline-none hover:text-electric-300 focus-visible:ring-2 focus-visible:ring-electric-400"
      >
        {t.legal.privacidad.title}
      </a>
    </p>
  )
}
