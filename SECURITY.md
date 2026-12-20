# Seguridad

Qué se revisó en el sitio, qué protecciones tiene, cuáles faltan y qué hacer el día que exista un
servidor detrás. Última revisión: **20 de diciembre de 2026**.

## Qué es este sitio

Una aplicación estática (React + Vite) publicada en GitHub Pages. GitHub entrega archivos ya
compilados: no hay servidor propio, base de datos ni inicio de sesión. Los formularios no envían
datos a ningún servidor; abren WhatsApp con el mensaje ya escrito.

Por eso los riesgos típicos de un backend (inyección SQL, robo de sesión, acceso a la base de datos)
hoy no aplican. Los que sí aplican a un sitio estático son estos:

| Riesgo | Protección en este proyecto |
| --- | --- |
| Meter código ajeno en la página (XSS) | No se usa `dangerouslySetInnerHTML`, `innerHTML`, `eval` ni `document.write`. React muestra los textos como texto plano. No hay enlaces `javascript:` ni `data:` armados con datos del visitante. |
| Enlaces que abren pestañas nuevas | Todos llevan `rel="noopener noreferrer"` (`ActionLink` lo agrega con `external`). |
| Mensajes de WhatsApp | `waLink()` en `src/lib/site.ts` codifica el texto con `encodeURIComponent`. |
| Datos para Google (JSON-LD) | Es fijo y está escrito a mano en `index.html`; no contiene nada que escriba el visitante. |
| Secretos en el código | No hay llaves, tokens ni contraseñas en `src/`, `public/`, `Dockerfile` ni `Caddyfile`. `.gitignore` excluye los archivos `.env`. |
| Dependencias con fallos conocidos | `npm audit` (20/12/2026): 0 vulnerabilidades en 105 paquetes. |
| Publicación | `.github/workflows/deploy-pages.yml` usa permisos mínimos (`contents: read`, `pages: write`, `id-token: write`) e instala con `npm ci`. |

Limitaciones conocidas:

- Los formularios solo se revisan en el navegador (`src/lib/leads.ts` y `ContactForm.tsx`). Basta
  mientras no haya un servidor; el día que lo haya, hay que repetir toda revisión allí.
- GitHub Pages no permite enviar cabeceras de seguridad (ver la sección siguiente).

## Cabeceras de seguridad

Las cabeceras son notas que el servidor manda junto con la página para decirle al navegador qué no
permitir. **GitHub Pages no deja personalizarlas**: al revisarlo el 20/12/2026, el sitio no enviaba
ninguna de las de la tabla.

| Cabecera | Valor recomendado | Para qué sirve | En GitHub Pages |
| --- | --- | --- | --- |
| `Strict-Transport-Security` (HSTS) | `max-age=31536000; includeSubDomains` | Obliga a usar siempre `https`. | No se puede enviar. Lo más cercano es activar **Enforce HTTPS**. |
| `X-Content-Type-Options` | `nosniff` | El navegador no adivina el tipo de archivo. | No se puede. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Al salir a otro sitio solo se entrega el dominio, no la página exacta. | Con `<meta name="referrer" content="strict-origin-when-cross-origin">` en cada HTML. |
| `Content-Security-Policy` | Ver "CSP recomendada" | Lista lo que la página puede cargar y ejecutar, y evita que otro sitio la muestre dentro de un marco. | Solo con `<meta http-equiv="Content-Security-Policy">`, con límites (ver abajo). |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Desactiva funciones del navegador que el sitio no usa. | No se puede. |
| `X-Frame-Options` | `DENY` | Versión antigua de `frame-ancestors`, para navegadores viejos. | No se puede. |

### Checklist en GitHub (fuera del repositorio)

- [ ] **Settings → Pages → Enforce HTTPS** activado. Sin esto, quien escriba la dirección con `http://` recibe la página sin cifrar.
- [ ] Dominio `verona-digital-studio.com` en **Settings → Pages → Custom domain**, con su certificado emitido.

### Si el sitio sale de GitHub Pages

Hay que poner las cabeceras en el servidor o en el proxy que entregue la página.

**Caddy (`Caddyfile`, ruta de Railway).** El archivo ya envía `X-Content-Type-Options` y
`Referrer-Policy`. Para completar, dentro del bloque `header { ... }`:

```caddyfile
		Permissions-Policy "camera=(), microphone=(), geolocation=()"
		Content-Security-Policy "<la CSP de la siguiente sección, en una sola línea>"
		Strict-Transport-Security "max-age=31536000; includeSubDomains"
```

No está probado en Railway: después del primer despliegue, revisar con `curl -sI https://tudominio/`.

**Otros hosts:** Cloudflare (Rules → Transform Rules → Modify Response Header, o un Worker), Netlify
(archivo `_headers`), Vercel (`headers` en `vercel.json`), Nginx o Apache (`add_header`).
`frame-ancestors` y HSTS **solo** funcionan por cabecera.

## CSP recomendada

La CSP es la lista de lo que la página tiene permitido cargar. Cerrada de más rompe el sitio sin
avisar, así que se recomienda probarla primero en modo aviso
(`Content-Security-Policy-Report-Only`) mirando la consola del navegador.

### Hoy (sin etiqueta de Google)

Todo sale del propio dominio: el código y los estilos de Vite, la fuente (empaquetada con
`@fontsource`), el video y la imagen del logo, y las capturas del portafolio. No se carga nada de
otros sitios.

```txt
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;
font-src 'self'; media-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self';
form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
```

En una cabecera puede ir en varias líneas; en una etiqueta `<meta>` tiene que ir en una sola.

| Pieza | Motivo |
| --- | --- |
| `script-src 'self'` | El HTML compilado no trae código escrito dentro del archivo: solo el paquete de Vite. |
| `style-src 'self' 'unsafe-inline'` | Vite y Tailwind generan una hoja propia, pero React pone estilos en línea (`style="..."`). Sin `'unsafe-inline'` se pierden. |
| `img-src 'self' data:` | Imágenes propias. `data:` permite íconos incrustados en el propio código. |
| `font-src 'self'` y `media-src 'self'` | La fuente y el video del logo se sirven desde el dominio. |
| `frame-ancestors 'none'` | Ningún otro sitio puede mostrar esta página dentro de un marco. Solo funciona por cabecera. |

### Cuando se active la etiqueta de Google Ads

Al pegar el ID de conversión en `src/lib/track.ts`, el sitio carga `gtag.js` y Google mide desde
sus propios dominios. Hay que permitirlos, con la lista oficial de Google:

| Directiva | Dominios que se agregan |
| --- | --- |
| `script-src` | `https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com` |
| `img-src` | `https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://www.google.com` |
| `connect-src` | Los mismos de `img-src`, más `https://ad.doubleclick.net` |
| `style-src` | `https://www.googletagmanager.com` |

Fuente: [Use Tag Manager with a Content Security Policy](https://developers.google.com/tag-platform/security/guides/csp).
Después de aplicar la CSP, comprobar que una conversión de prueba se registre.

La misma guía pide sumar `https://www.google.<TLD>` por cada dominio de país de Google que puedan
usar quienes te visiten (ahí no se admiten comodines).

### Si se pone como etiqueta en el HTML

En GitHub Pages la única forma es `<meta http-equiv="Content-Security-Policy" content="...">`. Tres
límites: `frame-ancestors`, `sandbox` y `report-uri` se ignoran; tiene que ir antes de cualquier
`<script>`; y hay que repetirla en los 6 archivos HTML (`index.html`, `gracias/index.html`,
`privacidad/index.html`, `cookies/index.html`, `accesibilidad/index.html` y `sms/index.html`).

## Si se agrega un backend, una API o un webhook

La parte que ve el visitante (este sitio) **no ejecuta SQL ni guarda datos**. Esos riesgos nacen el
día que un servidor reciba lo que escriben los formularios. Reglas para ese servidor:

### 1. Inyección SQL: consultas parametrizadas

Nunca se arma una consulta uniendo texto con lo que envió el visitante. La consulta va aparte y los
valores viajan como parámetros (prepared statements): el driver los trata siempre como datos.

```js
// ❌ Nunca: el valor se convierte en parte de la consulta
db.query(`SELECT * FROM leads WHERE phone = '${phone}'`)

// ✅ Siempre: consulta parametrizada
db.query('SELECT * FROM leads WHERE phone = $1', [phone])
```

- Con Supabase o un ORM, usar sus filtros (`.eq('phone', phone)`), que parametrizan solos. Las
  consultas escritas a mano siguen necesitando parámetros.
- Lo que no puede ser parámetro (nombre de columna, `ORDER BY`, `LIMIT`) se elige de una lista
  cerrada hecha por ti, nunca a partir de lo que envía el cliente.

### 2. Validar en el servidor, otra vez

Lo que se revisa en el navegador se puede saltar. El servidor repite la revisión con un esquema
(Zod, por ejemplo) y rechaza lo que no cumpla. Longitudes orientativas:

```ts
const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  business: z.string().trim().min(2).max(120),
  phone: z.string().transform((v) => v.replace(/\D/g, '')).pipe(z.string().min(10).max(15)),
  email: z.string().trim().email().max(160), // solo si algún formulario llega a pedirlo
  message: z.string().trim().max(1000).optional(), // y sin caracteres de control
  website: z.literal(''), // honeypot: tiene que llegar vacío
})
```

- **Honeypot:** campo oculto que una persona no ve ni llena, y un robot sí. Si llega con contenido,
  se descarta el envío en silencio.
- Si los formularios empiezan a enviar a un servidor, agregar además límite de envíos y un CAPTCHA
  (Turnstile, por ejemplo).

### 3. Permisos mínimos en la base de datos

- Un usuario de base de datos para la app que solo pueda hacer lo necesario (por ejemplo `INSERT` y
  `SELECT` en `leads`); nunca el dueño ni el superusuario.
- En Supabase o PostgreSQL, activar **RLS** (Row Level Security) en cada tabla y escribir políticas
  explícitas. La llave `service_role` vive solo en el servidor, nunca en el navegador.
- No guardar más datos de los que dice la Política de Privacidad, y actualizarla si eso cambia.

### 4. Webhooks y APIs

- **Autenticación:** cada llamada trae una firma (HMAC-SHA256 del cuerpo con un secreto) y una
  fecha. El servidor recalcula la firma sobre el cuerpo sin modificar y la compara en tiempo
  constante (`crypto.timingSafeEqual`). Rechaza si la fecha tiene más de 5 minutos, para que no
  sirva repetir una llamada capturada.
- **CORS estricto:** solo `https://verona-digital-studio.com`.
- **Límite de envíos** (rate limit) por IP y por teléfono, y límite de tamaño del cuerpo.
- Respuestas genéricas ante entradas inválidas, sin detalles internos. Registrar intentos sin
  guardar datos personales en los registros.

### 5. Secretos

- Solo en las variables de entorno del servidor (Railway, Supabase, etc.), nunca en el código.
- Todo lo que empiece por `VITE_` termina dentro del JavaScript público. Si no debe verse, no se
  llama `VITE_`.
- `.gitignore` excluye `.env` y `.env.*`, salvo `.env.example`.

## Dependencias

- Pasar `npm audit` de vez en cuando. Si marca algo, leer qué paquete es y qué arregla antes de
  tocar nada: `npm audit fix --force` puede romper el proyecto.
- La publicación usa `npm ci`, que instala exactamente lo que dice `package-lock.json`.
- Opcional: fijar las Actions de GitHub a su hash de commit en vez de a la etiqueta (`@v4`).

## Reportar un problema de seguridad

Escríbenos por WhatsApp al 813-593-7504. No hace falta que el problema esté confirmado: basta una
sospecha con la página donde se vio.
