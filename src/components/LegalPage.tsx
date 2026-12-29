import { useEffect, useLayoutEffect } from 'react'
import { LEGAL_IDS, type LegalId } from '../data/legal'
import { useLanguage } from '../i18n'
import { homeUrl, pageUrl } from '../lib/router'
import { SITE } from '../lib/site'
import { LogoLockup } from './icons/Logo'
import { CurrentYear } from './ui/CurrentYear'

const CHIP =
  'inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink outline-none transition-colors duration-200 hover:border-ink/50 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink'

/** Página legal: /privacidad/, /cookies/, /accesibilidad/ o /sms/. Los textos vienen de src/i18n/parts/. */
export function LegalPage({ page }: { page: LegalId }) {
  const { t } = useLanguage()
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
    <main className="flex min-h-dvh flex-col overflow-hidden px-5 py-6 sm:px-8">

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          href={homeUrl()}
          aria-label={t.nav.home}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <LogoLockup />
        </a>
      </header>

      <article className="mx-auto w-full max-w-2xl flex-1 py-10 sm:py-14">
        <p className="text-[13px] font-semibold text-ink">
          {t.common.legalInfo}
        </p>
        <h1 className="mt-4 text-balance font-display text-[clamp(2.75rem,11vw,4rem)] font-extrabold leading-[0.95]">
          {doc.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          {t.common.lastUpdated} {doc.updated}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-ink">{doc.intro}</p>

        {doc.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="font-display text-[1.875rem] font-bold leading-none">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-base leading-relaxed text-ink/90">
                {paragraph}
              </p>
            ))}
            {section.list ? (
              <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink/90">
                {section.list.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <p className="mt-10 text-base leading-relaxed text-ink/90">
          {t.common.legalContact(SITE.phoneDisplay)}
        </p>

        <nav
          aria-label={t.common.otherLegal}
          className="mt-8 flex flex-wrap gap-2.5 border-t border-line pt-6"
        >
          {LEGAL_IDS.filter((id) => id !== page).map((id) => (
            <a key={id} href={pageUrl(id)} className={CHIP}>
              {t.legal[id].title}
            </a>
          ))}
          <a href={homeUrl()} className={CHIP}>
            {t.common.backHome}
          </a>
        </nav>
      </article>

      <footer className="mx-auto w-full max-w-7xl text-sm text-muted">
        © <CurrentYear /> {SITE.name} · {SITE.location}
      </footer>
    </main>
  )
}
