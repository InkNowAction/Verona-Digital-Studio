// Corre solo después de "npm run build".
//
// 1. Copia index.html a 404.html (sin contenido): GitHub Pages usa ese archivo para las direcciones
//    que no existen y ahí la página se dibuja con JavaScript.
// 2. Crea la portada en inglés (dist/en/index.html) a partir de index.html, con su propia cabecera.
// 3. Escribe el contenido dentro del HTML de las dos portadas y de las páginas legales, para que se lea
//    sin ejecutar JavaScript. La página de gracias no: es personal y no sale en buscadores.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const DIST = 'dist'
const SSR_DIR = 'node_modules/.tmp/prerender'
const PAGES = ['', 'en/', 'privacidad/', 'cookies/', 'accesibilidad/', 'sms/']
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
const { render, detectLanguageSource, openHomeSource, english, base } = await import(pathToFileURL(resolve(SSR_DIR, 'entry.mjs')).href)

// La letra principal se pide junto con la página: evita que el texto se recoloque al llegar.
const font = readdirSync(`${DIST}/assets`).find((file) => /latin-wght-normal.*\.woff2$/.test(file))
if (!font) fail('no se encontró la letra principal en dist/assets.')

const head = `<link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin />
    <script>
      // Primero, la portada del idioma que toca. En las páginas legales, quien usa inglés no debe ver el
      // español del HTML: se oculta hasta que la página esté en inglés.
      // Si el código no llegara a cargar, a los 6 segundos se muestra igualmente.
      ;(function () {
        var html = document.documentElement
        var detectar = ${detectLanguageSource}
        var abrirPortada = ${openHomeSource}
        if (abrirPortada('${base}') || detectar('${base}') !== html.lang) {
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

// Portada en inglés: la misma página con idioma, título, descripción y datos para Google propios.
const attr = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
let en = readFileSync(`${DIST}/index.html`, 'utf8')
const swap = (pattern, text) => {
  if (!pattern.test(en)) fail(`dist/index.html no trae ${pattern}; no se puede crear la portada en inglés.`)
  en = en.replace(pattern, (_, before, after) => `${before}${text}${after}`)
}
const meta = (name) => new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*(")`)
swap(/(<html lang=")es(")/, 'en')
swap(/(<title>)[^<]*(<\/title>)/, attr(english.meta.title))
swap(/(<link rel="canonical" href=")[^"]*(")/, english.meta.url)
swap(meta('description'), attr(english.meta.description))
swap(meta('og:locale'), english.meta.locale)
swap(meta('og:url'), english.meta.url)
swap(meta('og:image:alt'), attr(english.meta.ogTitle))
for (const network of ['og', 'twitter']) {
  swap(meta(`${network}:title`), attr(english.meta.ogTitle))
  swap(meta(`${network}:description`), attr(english.meta.ogDescription))
}
// Es el mismo negocio (mismo @id): solo cambian los textos.
const schema = JSON.parse(en.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
schema.description = english.meta.ogDescription
delete schema.slogan
schema.areaServed[1].name = 'United States'
schema.hasOfferCatalog = {
  '@type': 'OfferCatalog',
  name: 'Digital services',
  itemListElement: [...english.services, 'Google Ads'].map((name) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name, areaServed: 'Tampa Bay, FL' },
  })),
}
swap(/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, JSON.stringify(schema))
mkdirSync(`${DIST}/en`, { recursive: true })
writeFileSync(`${DIST}/en/index.html`, en)

for (const page of PAGES) {
  const file = `${DIST}/${page}index.html`
  const html = readFileSync(file, 'utf8')
  if (!html.includes(EMPTY_ROOT)) fail(`${file} no trae ${EMPTY_ROOT}.`)

  const content = render(`${base}${page}`, page === 'en/' ? 'en' : 'es')
  if (!content.includes('<h1')) fail(`${file} salió sin título principal.`)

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
