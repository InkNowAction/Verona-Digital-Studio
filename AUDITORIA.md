# Auditoría de verona-digital-studio.com

Fecha: 29 de diciembre de 2026. Versión revisada: `main` en `487704f`, compilada.

## Medidas de antes

Lighthouse móvil sobre la versión compilada, mediana de 3 pasadas:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | Contenido principal visible | Saltos (CLS) |
|---|---|---|---|---|---|---|
| Portada en español | 100 | 91 | 100 | 100 | 0,9 s | 0,0003 |
| Portada en inglés | 100 | 91 | 100 | 100 | 0,9 s | 0,0003 |
| Privacidad | 100 | 100 | 100 | 100 | 0,9 s | 0,028 |

El 100 en SEO solo confirma los requisitos técnicos básicos. Lighthouse ejecuta JavaScript, así que no detecta los problemas 1 y 2.

## Impacto alto

### 1. El HTML llega vacío
- **Dónde:** `index.html` y las cuatro páginas legales: `<div id="root"></div>`.
- **Por qué perjudica:** Google tiene que ejecutar JavaScript para leer la web, y eso puede tardar más. Otros buscadores, asistentes de IA y vistas previas pueden no ejecutarlo y ver una página sin contenido. Las páginas legales, sin JavaScript, solo dicen que lo necesitan.
- **Arreglo:** escribir el contenido en español dentro del HTML al compilar, con React y Vite, que ya están en el proyecto.

### 2. Google puede ver la portada en inglés
- **Dónde:** `src/i18n/index.tsx`. Si el navegador no está en español, la web se muestra en inglés.
- **Por qué perjudica:** el HTML, la canonical y el sitemap son de la versión en español, pero al ejecutar JavaScript la página cambia de título, descripción y textos al inglés. El navegador de Google normalmente se identifica en inglés. Dos idiomas compiten por una sola dirección.
- **Arreglo:** el punto 1 lo mejora, pero no lo resuelve. La solución completa es una dirección propia para el inglés. **Pendiente de tu decisión.**

### 3. Los datos del negocio para Google tienen errores
- **Dónde:** JSON-LD de `index.html`.
- **Por qué perjudica:** dice que solo se atiende en español, aunque la web ofrece los dos idiomas, y pone "Tampa Bay" como ciudad, cuando es una región.
- **Arreglo:** declarar español e inglés, y dejar Tampa Bay solo como zona atendida. **Falta que digas la ciudad.**

### 4. El título no dice pronto qué se busca
- **Dónde:** `<title>` y descripción, en `index.html` y `src/i18n/parts/inicio.ts`.
- **Por qué perjudica:** el título tiene 84 caracteres, empieza por la marca y suele cortarse en los resultados. La descripción del HTML y la que pone JavaScript son distintas, y la segunda pasa de 170 caracteres.
- **Arreglo:** servicio y zona primero, marca al final, y un solo texto en los dos sitios.

### 5. El aspecto parece una plantilla
- **Dónde:** toda la web.
- **Por qué perjudica:** vendes diseño, y la web usa los recursos más repetidos: azul marino con cian, brillos borrosos, rejilla de fondo, titulares con degradado, etiquetas en mayúsculas sobre cada título e iconos dentro de cuadros iguales. Las secciones se ven casi idénticas.
- **Arreglo:** paleta y titulares nuevos. Hecho con la paleta verde selva y mango.

### 6. El color fuerte está en todas partes
- **Dónde:** cian en iconos, etiquetas, enlaces, bordes y botones de demos; verde en insignias.
- **Por qué perjudica:** los botones de contacto compiten con adornos.
- **Arreglo:** reservar el color más fuerte para WhatsApp, llamada y formularios.

## Impacto medio

### 7. Un titular promete una posición en Google
- **Dónde:** sección Planes: "Aparece arriba en Google" y "Show up at the top of Google".
- **Por qué perjudica:** nadie puede garantizarlo, y resta credibilidad.
- **Arreglo:** "Aparece en Google cuando te buscan".

### 8. Fallos de accesibilidad
- **Dónde:** listas de razones y garantías mal estructuradas; números 01, 02 y 03 del proceso con contraste de 1,45; enlaces del logo cuyo nombre para lectores no coincide con lo que se ve; "Saltar al contenido" y la descripción de la ilustración siempre en español.
- **Por qué perjudica:** complica la web a quien usa lector de pantalla y baja la nota a 91.
- **Arreglo:** corregir la estructura, los nombres y el contraste.

### 9. Pequeño salto al cargar la letra
- **Dónde:** páginas legales, CLS de 0,028. Está dentro de lo aceptable.
- **Por qué perjudica:** el texto se recoloca cuando llega la tipografía.
- **Arreglo:** pedir la tipografía desde el principio.

### 10. Capturas de demos más pesadas de lo necesario
- **Dónde:** `src/assets/demos`, 7 archivos JPEG que suman unos 660 KB. También les faltan ancho y alto en el HTML.
- **Por qué perjudica:** gastan datos en el celular al bajar. No frenan la portada, porque se cargan después.
- **Arreglo:** usar WebP y declarar las medidas.

## Impacto bajo

- **11. Sitemap:** la fecha de la portada es del 19 de diciembre. Se actualiza.
- **12. Encabezados:** hay un solo H1, con servicio y zona, y el orden es correcto. No hace falta cambiarlo.
- **13. Página larga:** unos 26.900 px en celular y 14.900 en computadora, en buena parte por las tarjetas apiladas. Se reduce algo al ajustar los espacios, sin quitar contenido.
- **14. Prueba social:** no hay testimonios ni cifras. Sus secciones siguen ocultas hasta que existan datos reales.

## Lo que ya está bien

- No hay contenido desbordado en 390 ni en 1280 px, en ninguno de los dos idiomas.
- En 390 px se ven la oferta y el botón de WhatsApp sin bajar, también con el aviso de cookies.
- `robots.txt`, la canonical y las descripciones de las páginas legales son correctos.
- El video del logo se carga después de la página, y la portada pesa unos 320 KB en total.

## Medidas de después

Mismo equipo y mismo método, sobre la rama `mejora-seo-estetica`:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | Contenido principal visible | Saltos (CLS) |
|---|---|---|---|---|---|---|
| Portada en español | 100 | 100 | 100 | 100 | 0,76 s | 0 |
| Portada en inglés | 100 | 100 | 100 | 100 | 0,76 s | 0 |
| Privacidad | 100 | 100 | 100 | 100 | 0,76 s | 0 |

La portada pasa de 321 a 474 KB, por la letra nueva de los titulares y las tres capturas de trabajos reales. En celular, la página en español mide 19.000 px de alto; antes, 26.900. El contraste mínimo del texto es de 5,84:1.

**Pendiente:** el punto 2 (dirección propia para el inglés) y la ciudad del punto 3.
