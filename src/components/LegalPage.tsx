import { useEffect, useLayoutEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { LEGAL_IDS, type LegalId } from '../data/legal'
import { useLanguage } from '../i18n'
import { homeUrl, pageUrl } from '../lib/router'
import { SITE } from '../lib/site'
import { LogoLockup } from './icons/Logo'
import { CurrentYear } from './ui/CurrentYear'

const CHIP =
  'inline-flex items-center gap-2 rounded-full border border-navy-600 px-4 py-2 text-sm font-semibold text-slate-200 outline-none transition-colors duration-200 hover:border-electric-400/60 hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400'

/** El teléfono con guiones que no se parten: en celular se lee entero en una línea. */
const keepPhone = (text: string): string =>
  text.replaceAll(SITE.phoneDisplay, SITE.phoneDisplay.replaceAll('-', '\u2011'))

/** Página legal: /privacidad/, /cookies/, /accesibilidad/ o /sms/. Los textos vienen de src/i18n/parts/. */
export function LegalPage({ page }: { page: LegalId }) {
  const { lang, t } = useLanguage()
  const doc = t.legal[page]

  // El título y la descripción de la página siguen al idioma y se cambian antes de que el
  // navegador vuelva a pintar.
  useLayoutEffect(() => {
    document.title = `${doc.title} | ${SITE.name}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', doc.description)
  }, [doc])

  // Al entrar o al cambiar de página legal se vuelve arriba; cambiar de idioma, no.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden px-5 py-6 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-fade absolute inset-0" />
        <div className="absolute left-1/2 top-[-16rem] size-[560px] -translate-x-1/2 rounded-full bg-electric-400/[0.1] blur-[150px]" />
      </div>

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          href={homeUrl(lang)}
          aria-label={t.nav.home}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
        >
          <LogoLockup />
        </a>
      </header>

      <article className="mx-auto w-full max-w-2xl flex-1 py-10 sm:py-14">
        <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-electric-400">
          {t.common.legalInfo}
        </p>
        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          {t.common.lastUpdated} {doc.updated}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">{doc.intro}</p>

        {doc.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-xl font-bold tracking-tight text-white">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-base leading-relaxed text-slate-400">
                {keepPhone(paragraph)}
              </p>
            ))}
            {section.list ? (
              <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-slate-400">
                {section.list.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-electric-400"
                    />
                    <span>{keepPhone(item)}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <p className="mt-10 text-base leading-relaxed text-slate-400">
          {keepPhone(t.common.legalContact(SITE.phoneDisplay))}
        </p>

        <nav
          aria-label={t.common.otherLegal}
          className="mt-8 flex flex-wrap gap-2.5 border-t border-navy-700/70 pt-6"
        >
          {LEGAL_IDS.filter((id) => id !== page).map((id) => (
            <a key={id} href={pageUrl(id)} className={CHIP}>
              {t.legal[id].title}
            </a>
          ))}
          <a href={homeUrl(lang)} className={CHIP}>
            {t.common.backHome}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </nav>
      </article>

      <footer className="mx-auto w-full max-w-7xl text-sm text-slate-400">
        © <CurrentYear /> {SITE.name} · {SITE.location}
      </footer>
    </main>
  )
}
