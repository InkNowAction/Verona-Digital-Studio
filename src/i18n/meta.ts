import type { PageId } from '../data/pages'
import { SITE } from '../lib/site'
import { pathTo } from '../lib/router'
import { DICTIONARIES, type Language } from './translations'

/** Título, descripción y dirección de una página, para la pestaña, Google y las vistas previas al compartir. */
export function pageMeta(page: PageId, lang: Language) {
  const t = DICTIONARIES[lang]
  if (page === 'inicio') return t.meta
  const { title, description } = t.pages.meta[page]
  return {
    ...t.meta,
    url: `${SITE.url}${pathTo(page, lang)}`,
    title,
    description,
    ogTitle: title,
    ogDescription: description,
  }
}
