// Corre solo después de "npm run build".
//
// 1. Copia index.html a 404.html (sin contenido): GitHub Pages usa ese archivo para las direcciones
//    que no existen y ahí la página se dibuja con JavaScript.
// 2. Crea las demás páginas del menú, en los dos idiomas, a partir de index.html y con su propia cabecera
//    (la lista está en src/data/pages.ts).
// 3. Escribe el contenido dentro del HTML de esas páginas y de las legales, para que se lea
//    sin ejecutar JavaScript. La página de gracias no: es personal y no sale en buscadores.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const DIST = 'dist'
const SSR_DIR = 'node_modules/.tmp/prerender'
const LEGAL = ['privacidad/', 'cookies/', 'accesibilidad/', 'sms/']
const EMPTY_ROOT = '<div id="root"></div>'

const fail = (message) => {
  console.error(`postbuild: ${message}`)
  process.exit(1)
}

if (!existsSync(`${DIST}/index.html`)) fail('no existe dist/index.html. Ejecuta primero "vite build".')

copyFileSync(`${DIST}/index.html`, `${DIST}/404.html`)
console.log('postbuild: dist/404.html creado (respaldo de GitHub Pages).')

// Misma aplicación, compilada para Node. Las rutas de imágenes salen iguales que en la web.
await build({
  logLevel: 'error',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: SSR_DIR,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { input: 'src/entry-server.tsx', output: { entryFileNames: 'entry.mjs' } },
  },
})
const { render, detectLanguageSource, openPageSource, pages, siteMap, englishServices, base } = await import(pathToFileURL(resolve(SSR_DIR, 'entry.mjs')).href)

// La letra principal se pide junto con la página: evita que el texto se recoloque al llegar.
const font = readdirSync(`${DIST}/assets`).find((file) => /latin-wght-normal.*\.woff2$/.test(file))
if (!font) fail('no se encontró la letra principal en dist/assets.')

const head = `<link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin />
    <script>
      // Primero, la página que toca (otro idioma o una sección que se mudó). En las páginas legales, quien usa inglés no debe ver el
      // español del HTML: se oculta hasta que la página esté en inglés.
      // Si el código no llegara a cargar, a los 6 segundos se muestra igualmente.
      ;(function () {
        var html = document.documentElement
        var detectar = ${detectLanguageSource}
        var abrirPagina = ${openPageSource}
        var sitio = ${JSON.stringify(siteMap)}
        if (abrirPagina('${base}', sitio) || detectar('${base}', sitio) !== html.lang) {
          html.classList.add('espera-idioma')
          setTimeout(function () { html.classList.remove('espera-idioma') }, 6000)
        }
        // Un formulario enviado antes de que cargue el código recargaría la página con los datos en la dirección.
        document.addEventListener('submit', function (event) { event.preventDefault() }, true)
      })()
    </script>
    <style>.espera-idioma #root { visibility: hidden }</style>
    <noscript><style>[data-reveal] { opacity: 1 !important; transform: none !important } form { display: none }</style></noscript>
  </head>`

// Cada página del menú: la misma base con idioma, título, descripción y datos para Google propios.
const attr = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
const meta = (name) => new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*(")`)
const SCHEMA = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/
const template = readFileSync(`${DIST}/index.html`, 'utf8')
const business = JSON.parse(template.match(SCHEMA)[2])

/** Datos estructurados: la portada describe el negocio; las demás, su servicio y su lugar en el sitio. */
function schemaFor(page) {
  if (page.id === 'inicio') {
    if (page.lang === 'es') return business
    // Es el mismo negocio (mismo @id): solo cambian los textos.
    const { slogan, ...schema } = structuredClone(business)
    schema.description = page.meta.ogDescription
    schema.areaServed[1].name = 'United States'
    schema.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Digital services',
      itemListElement: [...englishServices, 'Google Ads'].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, areaServed: 'Tampa Bay, FL' },
      })),
    }
    return schema
  }
  const home = pages.find((other) => other.id === 'inicio' && other.lang === page.lang)
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [home, page].map(({ name, meta: { url } }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: url,
    })),
  }
  const service = {
    '@type': 'Service',
    name: page.name,
    description: page.meta.description,
    url: page.meta.url,
    areaServed: { '@type': 'Place', name: 'Tampa Bay, Florida' },
    provider: {
      '@type': 'ProfessionalService',
      '@id': business['@id'],
      name: business.name,
      url: business.url,
      telephone: business.telephone,
      image: business.image,
      address: business.address,
    },
  }
  return { '@context': 'https://schema.org', '@graph': page.id === 'demos' ? [breadcrumb] : [service, breadcrumb] }
}

for (const page of pages) {
  if (page.path === '') continue
  let html = template
  const swap = (pattern, text) => {
    if (!pattern.test(html)) fail(`dist/index.html no trae ${pattern}; no se puede crear ${page.path}.`)
    html = html.replace(pattern, (_, before, after) => `${before}${text}${after}`)
  }
  const { meta: m, alternates } = page
  swap(/(<html lang=")es(")/, page.lang)
  swap(/(<title>)[^<]*(<\/title>)/, attr(m.title))
  swap(/(<link rel="canonical" href=")[^"]*(")/, m.url)
  swap(/(hreflang="es" href=")[^"]*(")/, alternates.es)
  swap(/(hreflang="en" href=")[^"]*(")/, alternates.en)
  swap(/(hreflang="x-default" href=")[^"]*(")/, alternates.es)
  swap(meta('description'), attr(m.description))
  swap(meta('og:locale'), m.locale)
  swap(meta('og:url'), m.url)
  swap(meta('og:image:alt'), attr(m.ogTitle))
  for (const network of ['og', 'twitter']) {
    swap(meta(`${network}:title`), attr(m.ogTitle))
    swap(meta(`${network}:description`), attr(m.ogDescription))
  }
  html = html.replace(SCHEMA, (_, open, __, close) => `${open}${JSON.stringify(schemaFor(page))}${close}`)
  mkdirSync(`${DIST}/${page.path}`, { recursive: true })
  writeFileSync(`${DIST}/${page.path}index.html`, html)
}

for (const { path: page, lang } of [...pages, ...LEGAL.map((path) => ({ path, lang: 'es' }))]) {
  const file = `${DIST}/${page}index.html`
  const html = readFileSync(file, 'utf8')
  if (!html.includes(EMPTY_ROOT)) fail(`${file} no trae ${EMPTY_ROOT}.`)

  const content = render(`${base}${page}`, lang)
  if (content.split('<h1').length !== 2) fail(`${file} debe tener un solo título principal.`)

  // Con funciones: en los textos hay "$" (precios) y replace() los trataría como códigos especiales.
  const result = html
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
    .replace('</head>', () => head)
    .replace(EMPTY_ROOT, () => `<div id="root">${content}</div>`)
  writeFileSync(file, result)
  console.log(`postbuild: ${file} con contenido (${Math.round(result.length / 1024)} KB).`)
}

// Nombres que tuvieron las fotos hasta el 30/12/2026. Se mantienen para quien aún tenga abierta una versión
// anterior de la web; las nuevas ya no cambian de nombre (ver assetFileNames en vite.config.ts).
const OLD_IMAGES = {
  'alisio-hvac': ['alisio-hvac-DxYYGODJ.jpeg', 'alisio-hvac-C6O37WQC.webp'],
  barberia: ['barberia-DWzMRXJZ.jpeg', 'barberia-DiyFf7fC.webp'],
  'car-detailing': ['car-detailing-CwdvWF2l.jpeg', 'car-detailing-BWMG2M6A.webp'],
  landscaping: ['landscaping-3lYZ-1KP.jpeg', 'landscaping-Ds2aOHPg.webp'],
  mecanico: ['mecanico-B6rAhS8e.jpeg', 'mecanico-BtKF9U9s.webp'],
  renovacion: ['renovacion-7oYg94gS.jpeg', 'renovacion-Bd7HnWZe.webp'],
  'salon-de-belleza': ['salon-de-belleza-CL6qlP_e.jpeg', 'salon-de-belleza-DS9YpfFr.webp'],
  'reyes-fish-desktop': ['reyes-fish-desktop-x8vvmWCJ.webp'],
  'reyes-fish-mobile': ['reyes-fish-mobile-CqfKYCt0.webp'],
  'logo-mark-256': ['logo-mark-256-Cgn6ABgP.webp'],
}
for (const [name, old] of Object.entries(OLD_IMAGES)) {
  // Si una foto se retira del sitio, su nombre antiguo deja de hacer falta.
  if (!existsSync(`${DIST}/img/${name}.webp`)) continue
  for (const file of old) copyFileSync(`${DIST}/img/${name}.webp`, `${DIST}/assets/${file}`)
}

rmSync(SSR_DIR, { recursive: true, force: true })
