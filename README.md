# Verona Digital Studio — Sitio web oficial

Página web de **Verona Digital Studio**: creación de sitios web y sistemas digitales para
negocios locales y latinos en Tampa Bay, FL.

Hecha con **React + Vite + TypeScript + Tailwind CSS** (más `lucide-react` para los iconos) y
preparada para publicarse en Railway.

## Ver el sitio en tu computadora

Necesitas Node.js 22.12 o más nuevo.

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:5173
```

Con el servidor encendido, el sitio se actualiza solo cada vez que guardas un archivo.

| Comando           | Qué hace                                                        |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Sitio en modo desarrollo en `http://localhost:5173`.            |
| `npm run build`   | Revisa TypeScript y crea la versión final en la carpeta `dist/`. |
| `npm run preview` | Muestra la versión final (`dist/`) como se verá publicada.      |

## Dónde se cambia cada cosa

No hace falta tocar los componentes para editar el contenido. Los textos del sitio están en
`src/i18n/parts/`, cada archivo con su versión en español (`es`) e inglés (`en`); lo que no es
texto (enlaces, iconos, precios) está en `src/data/`.

| Quiero cambiar…                      | Archivo                                                      |
| ------------------------------------ | ----------------------------------------------------------- |
| **Cualquier texto del sitio**        | `src/i18n/parts/` (cambia `es` y su pareja en `en`)          |
| **Los enlaces de mis demos**         | `src/data/demos.ts` (trae instrucciones dentro del archivo)  |
| Iconos y orden de los servicios      | `src/data/services.ts`                                      |
| Enlace y capturas de Reyes Fish      | `src/data/proyectos.ts`                                     |
| Orden de los pasos de "Cómo trabajamos" | `src/data/process.ts`                                   |
| Enlaces del menú                     | `src/data/navigation.ts`                                    |
| Direcciones de las páginas           | `src/data/pages.ts` (y `public/sitemap.xml`)                |
| Qué secciones lleva cada página      | `src/App.tsx`                                               |
| Título y descripción en Google       | `src/i18n/parts/paginas.ts` (los de la portada, en `inicio.ts`) |
| Preguntas frecuentes de cada página  | `src/data/faq.ts`                                           |
| Precios de los planes                | `src/data/planes.ts`                                        |
| Teléfono, WhatsApp, dominio, ciudad  | `src/lib/site.ts`                                           |
| Colores y tipografía                 | `src/index.css`                                             |
| Iconos e imagen para compartir       | `public/`                                                   |

Al cambiar teléfono, WhatsApp o dominio, revisa también `index.html`, `public/robots.txt` y
`public/sitemap.xml`.

### Agregar una demo

1. Abre `src/data/demos.ts`.
2. Copia uno de los bloques `{ ... }` de la lista `DEMOS` y pégalo al final.
3. Cambia el nombre, el giro, la descripción y el grupo (`group`: autos, belleza o casa), y pega el
   enlace en `url`.
   - Con enlace: el botón dice "Abrir demo".
   - Sin enlace (`url: ''`): el botón dice "Pedir demo por WhatsApp".
4. Guarda. La demo aparece sola en la página de Demos (y en la portada si dejas
   `inPortfolio: true`; lo ideal son 3).

## Campañas de Google Ads

**Direcciones finales de los anuncios.** Cada idioma tiene su portada, así que el anuncio abre
la página directa, sin saltos:

| Campaña        | URL final                                  |
| -------------- | ------------------------------------------ |
| Inglés (EN)    | `https://verona-digital-studio.com/en/`    |
| Español (ES)   | `https://verona-digital-studio.com/`       |

Los enlaces viejos con `?lang=en` siguen funcionando: llevan a `/en/` sin perder el resto de la
dirección (gclid, `#planes`…).

**Enlaces de sitio (sitelinks).** Cada servicio tiene su página, en español e inglés:

| Página      | Español         | Inglés             |
| ----------- | --------------- | ------------------ |
| Páginas web | `/paginas-web/` | `/en/websites/`    |
| Google Ads  | `/google-ads/`  | `/en/google-ads/`  |
| Demos       | `/demos/`       | `/en/demos/`       |

Los enlaces viejos a secciones de la portada (`/#paquetes`, `/en/#planes`…) siguen funcionando: llevan
a la página nueva sin perder el gclid.

**Solicitudes.** Cada envío del formulario corto o del de contacto se guarda en tu hoja de Google
"Solicitudes web" y te llega por correo, aunque el visitante no pulse Enviar en WhatsApp. El código
de la hoja y cómo activarlo están en `scripts/google-apps-script/solicitudes.gs`; su dirección
(`/exec`) va en `LEADS_ENDPOINT`, en `src/lib/leads.ts`.

**Conversiones.** Pega el ID (`AW-…`) y las etiquetas en `src/lib/track.ts`; ese archivo explica
dónde se consiguen. Con la hoja activa, la conversión principal se cuenta cuando la hoja confirma
que guardó la solicitud; sin ella, al abrirse WhatsApp. Los toques en "Llamar" y "WhatsApp" pueden
contarse como conversiones secundarias. La etiqueta de Google solo se carga si el visitante acepta
"Medición y publicidad" en el aviso de cookies.

## Publicar con dominio propio: dos caminos

El repositorio ya trae lo que pide un hosting estático: `.nojekyll`, el `CNAME` con el dominio
`verona-digital-studio.com` y un respaldo `404.html` que evita el error 404 al recargar
`/gracias` en GitHub Pages.

**Repositorio público → GitHub Pages (gratis)**

1. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. El flujo "Publicar en GitHub Pages" corre solo con cada cambio que llega a `main`.
   También puedes lanzarlo a mano desde la pestaña **Actions**.
3. Configura el DNS de tu dominio: registro `A` para `verona-digital-studio.com` y `CNAME`
   para `www`. GitHub te muestra los valores exactos en **Settings → Pages**.
4. Cuando el DNS responda, activa **Enforce HTTPS**.

**Repositorio privado → Cloudflare Pages, Vercel o Railway**

1. Conecta el repositorio desde el panel del hosting, sin cambiar su visibilidad.
2. Comando de compilación: `npm run build`. Carpeta que se publica: `dist`.
3. Asigna tu dominio propio en el panel y espera a que el certificado SSL quede activo.

> Para probar el sitio dentro de una subcarpeta, crea un archivo `.env` con
> `VITE_BASE_PATH=/nombre-de-la-carpeta/` antes de compilar. Para un dominio propio no hace
> falta: la base ya es `/`.

## Publicar en Railway

El repositorio ya trae el `Dockerfile` y el `Caddyfile` que Railway necesita.

1. Sube el repositorio a GitHub.
2. En Railway: **New Project → Deploy from GitHub repo** y elige este repositorio.
3. Railway detecta el `Dockerfile`, compila el sitio y lo publica. No hay que configurar nada:
   el puerto lo asigna Railway automáticamente.
4. En el servicio: **Settings → Networking** para generar la dirección de Railway o conectar
   tu dominio `verona-digital-studio.com` (Railway te indica qué registrar en tu proveedor de dominio).

Desde ahí, cada cambio que subas a GitHub se publica solo.

> Alternativa más simple: al crear el proyecto en Railway puedes elegir el tipo **Website**.
> Publica la carpeta `dist/` directamente, sin Docker, y también admite tu dominio.

## Seguridad

El sitio es estático: no tiene servidor propio ni base de datos, y los formularios no envían datos a
ningún servidor (abren WhatsApp). Lo que se revisó, la política CSP recomendada, las cabeceras que
GitHub Pages no permite enviar y el checklist para un futuro backend están en [SECURITY.md](SECURITY.md).

## Estructura

```
index.html                  SEO, datos para Google e imagen al compartir enlaces
public/                     Iconos, imagen al compartir, robots.txt, sitemap.xml
src/
  App.tsx                   Las páginas y qué secciones lleva cada una, en orden
  index.css                 Colores, tipografía y estilos base
  i18n/                    Todos los textos del sitio, en español e inglés (carpeta parts/)
  data/                     Estructura del contenido: enlaces, iconos, precios
  lib/site.ts               Teléfono, WhatsApp y dominio
  components/layout/        Menú superior, pie de página y botón flotante para volver al inicio
  components/sections/      Inicio, Servicios, Portafolio, Demos, Proceso, Planes, Garantías,
                            Add-ons, Preguntas frecuentes, Contacto
  components/visuals/       Ilustraciones (monitor, laptop, vistas previas de demos)
Dockerfile, Caddyfile       Instrucciones para publicar en Railway
SECURITY.md                  Revisiones de seguridad, CSP y checklist para un futuro backend
```
