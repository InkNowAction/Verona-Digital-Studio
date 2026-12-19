// Corre solo después de "npm run build".
// Copia index.html a 404.html: GitHub Pages usa ese archivo para las direcciones que no
// existen, así que al recargar /gracias se abre el sitio en vez de un error 404.
import { copyFileSync, existsSync } from 'node:fs'

const from = 'dist/index.html'
const to = 'dist/404.html'

if (!existsSync(from)) {
  console.error(`postbuild: no existe ${from}. Ejecuta primero "vite build".`)
  process.exit(1)
}

copyFileSync(from, to)
console.log('postbuild: dist/404.html creado (respaldo para /gracias en GitHub Pages).')
