import { useLanguage } from '../../i18n'
import { currentPage, linkTo } from '../../lib/router'

/** "Read in English": solo se ve si el navegador no está en español (clase que pone src/i18n/detect.ts). */
export function EnglishNotice() {
  const { lang, setLang } = useLanguage()
  if (lang !== 'es') return null

  return (
    <a
      href={linkTo(currentPage(), 'en')}
      lang="en"
      onClick={(event) => {
        event.preventDefault()
        setLang('en')
      }}
      className="aviso-idioma mb-1 min-h-11 items-center self-start rounded text-sm font-semibold text-electric-400 underline underline-offset-4 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400"
    >
      Read this page in English
    </a>
  )
}
