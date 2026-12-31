import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { linkTo } from '../../lib/router'
import { cn } from '../../lib/site'
import { CONTAINER, SectionHeading } from '../ui/Primitives'

/** Portada: qué hace el estudio, con la entrada a cada servicio. */
export function Routes() {
  const { lang, t } = useLanguage()
  const text = t.pages.routes
  const routes = [
    { ...text.web, href: linkTo('paginas-web', lang) },
    { ...text.ads, href: linkTo('google-ads', lang) },
  ]

  return (
    <section
      id="que-hacemos"
      aria-labelledby="que-hacemos-titulo"
      className="relative border-y border-navy-700/60 bg-navy-900/40 py-16 sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <SectionHeading
          id="que-hacemos-titulo"
          eyebrow={text.eyebrow}
          title={
            <>
              {text.titleA} <span className="text-gradient">{text.titleB}</span>
            </>
          }
        />

        <ul className="mt-8 grid divide-y divide-white/10 border-t border-white/10 md:grid-cols-2 md:divide-x md:divide-y-0 lg:mt-12">
          {routes.map((route, index) => (
            <li key={route.href} data-reveal="fade">
              <a
                href={route.href}
                className={cn(
                  'group flex h-full flex-col items-start rounded-sm py-7 outline-none focus-visible:ring-2 focus-visible:ring-electric-400 md:py-9',
                  index === 0 ? 'md:pr-10' : 'md:pl-10',
                )}
              >
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">{route.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-slate-400">{route.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-bold text-electric-400 transition-colors duration-200 group-hover:text-electric-300">
                  {route.link}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out-strong motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
