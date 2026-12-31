/**
 * Páginas del sitio que existen en los dos idiomas, con su dirección en cada uno.
 * Las legales y la de gracias no están aquí: tienen una sola dirección (ver src/lib/router.ts).
 *
 * Si cambias una dirección, cámbiala también en public/sitemap.xml.
 */
export const PAGES = {
  inicio: { es: '', en: 'en/' },
  'paginas-web': { es: 'paginas-web/', en: 'en/websites/' },
  'google-ads': { es: 'google-ads/', en: 'en/google-ads/' },
  demos: { es: 'demos/', en: 'en/demos/' },
} as const

export type PageId = keyof typeof PAGES
export const PAGE_IDS = Object.keys(PAGES) as PageId[]

/**
 * Secciones que antes estaban en la portada: los enlaces viejos (anuncios, mensajes ya enviados),
 * como /#paquetes, llevan a su lugar nuevo.
 */
export const MOVED_SECTIONS: Readonly<Record<string, PageId>> = {
  servicios: 'paginas-web',
  paquetes: 'paginas-web',
  garantias: 'paginas-web',
  addons: 'paginas-web',
  proceso: 'paginas-web',
  planes: 'google-ads',
  demos: 'demos',
}

/** Lo que necesita src/i18n/detect.ts, que no puede importar nada. */
export const SITE_MAP = { pages: PAGES, moved: MOVED_SECTIONS }
export type SiteMap = {
  pages: Readonly<Record<string, { es: string; en: string }>>
  moved: Readonly<Record<string, string>>
}
