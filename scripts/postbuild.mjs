// Corre solo después de "npm run build".
//
// 1. Copia index.html a 404.html (sin contenido): GitHub Pages usa ese archivo para las direcciones
//    que no existen y ahí la página se dibuja con JavaScript.
// 2. Escribe el contenido en español dentro del HTML de la portada y de las páginas legales, para que
//    se lea sin ejecutar JavaScript. La página de gracias no: es personal y no sale en buscadores.
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const DIST = 'dist'
const SSR_DIR = 'node_modules/.tmp/prerender'
const PAGES = ['', 'privacidad/', 'cookies/', 'accesibilidad/', 'sms/']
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
const { render, detectLanguageSource, base } = await import(pathToFileURL(resolve(SSR_DIR, 'entry.mjs')).href)

// Las dos letras (texto y titulares) se piden junto con la página: evita que el texto se recoloque al llegar.
const fonts = readdirSync(`${DIST}/assets`).filter((file) => /-latin-wght-normal.*\.woff2$/.test(file))
if (fonts.length !== 2) fail(`se esperaban 2 letras en dist/assets y hay ${fonts.length}.`)

const head = `${fonts
  .map((font) => `<link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')}
    <script>
      // Quien usa inglés no debe ver el español del HTML: se oculta hasta que la página esté en inglés.
      // Si el código no llegara a cargar, a los 6 segundos se muestra igualmente.
      ;(function () {
        var html = document.documentElement
        var detectar = ${detectLanguageSource}
        if (detectar() !== 'es') {
          html.classList.add('espera-idioma')
          setTimeout(function () { html.classList.remove('espera-idioma') }, 6000)
        }
        // Un formulario enviado antes de que cargue el código recargaría la página con los datos en la dirección.
        document.addEventListener('submit', function (event) { event.preventDefault() }, true)
      })()
    </script>
    <style>.espera-idioma #root { visibility: hidden }</style>
    <noscript><style>[data-reveal] { opacity: 1 !important; transform: none !important } [data-plegado] { display: flex !important } form { display: none }</style></noscript>
  </head>`

for (const page of PAGES) {
  const file = `${DIST}/${page}index.html`
  const html = readFileSync(file, 'utf8')
  if (!html.includes(EMPTY_ROOT)) fail(`${file} no trae ${EMPTY_ROOT}.`)

  // Los estilos van dentro de la página: se ve antes, sin esperar a otro archivo.
  const sheet = html.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/)
  if (!sheet) fail(`${file} no enlaza su hoja de estilos.`)
  const css = readFileSync(`${DIST}/${sheet[1].slice(base.length)}`, 'utf8')

  const content = render(`${base}${page}`)
  if (!content.includes('<h1')) fail(`${file} salió sin título principal.`)

  // Con funciones: en los textos hay "$" (precios) y replace() los trataría como códigos especiales.
  const result = html
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
    .replace(sheet[0], () => `<style>${css}</style>`)
    .replace('</head>', () => head)
    .replace(EMPTY_ROOT, () => `<div id="root">${content}</div>`)
  writeFileSync(file, result)
  console.log(`postbuild: ${file} con contenido (${Math.round(result.length / 1024)} KB).`)
}

rmSync(SSR_DIR, { recursive: true, force: true })
