import type { DemoId } from '../i18n/parts/demos'
import type { DemoGroup } from '../i18n/parts/paginas'
import type { Language } from '../i18n/translations'
// Capturas de presentación de cada demo (se empaquetan junto con el sitio).
// Los .jpeg de la misma carpeta son los originales: la web usa las copias .webp, que pesan menos.
import barberiaImage from '../assets/demos/barberia.webp'
import autoDetailingImage from '../assets/demos/car-detailing.webp'
import jardineriaImage from '../assets/demos/landscaping.webp'
import tallerMecanicoImage from '../assets/demos/mecanico.webp'
import remodelacionCasasImage from '../assets/demos/renovacion.webp'
import salonBellezaImage from '../assets/demos/salon-de-belleza.webp'
import alisioHvacImage from '../assets/demos/alisio-hvac.webp'
import alisioHvacImageEs from '../assets/demos/alisio-hvac-es.webp'
import techosImage from '../assets/demos/techos-es.webp'
import techosImageEn from '../assets/demos/techos-en.webp'
import plomeriaImage from '../assets/demos/plomeria-es.webp'
import plomeriaImageEn from '../assets/demos/plomeria-en.webp'
import wrapsImage from '../assets/demos/wraps-es.webp'
import wrapsImageEn from '../assets/demos/wraps-en.webp'
import unasImage from '../assets/demos/unas-es.webp'
import unasImageEn from '../assets/demos/unas-en.webp'
import tallerCard from '../assets/demos/taller-tarjeta.webp'
import detailingCard from '../assets/demos/detailing-tarjeta-es.webp'
import detailingCardEn from '../assets/demos/detailing-tarjeta-en.webp'
import techosCard from '../assets/demos/techos-tarjeta-es.webp'
import techosCardEn from '../assets/demos/techos-tarjeta-en.webp'
import wrapsCard from '../assets/demos/wraps-tarjeta-es.webp'
import wrapsCardEn from '../assets/demos/wraps-tarjeta-en.webp'
import unasCard from '../assets/demos/unas-tarjeta-es.webp'
import unasCardEn from '../assets/demos/unas-tarjeta-en.webp'

/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  DEMOS — AQUÍ PONES LOS ENLACES DE TODAS TUS DEMOS
 *
 *  Este archivo guarda el enlace y la captura de cada demo. Los textos (nombre,
 *  giro, descripción y puntos) están en src/i18n/parts/demos.ts, en español e inglés.
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  CÓMO AGREGAR UNA DEMO
 *  ──────────────────────
 *  1. En src/i18n/parts/demos.ts, dentro de "items", agrega un bloque con un id nuevo
 *     (minúsculas y guiones) y sus textos en español; luego su pareja en inglés.
 *  2. Copia un bloque { ... } de la lista DEMOS de abajo, pégalo al final y usa ese mismo id.
 *  3. Pega el enlace de tu demo en "url".
 *       → Con enlace:      el botón dice "Abrir demo".
 *       → Sin enlace (""): el botón dice "Pedir demo por WhatsApp".
 *  4. Captura de presentación: guarda la imagen en la carpeta "src/assets/demos", impórtala
 *     arriba del todo (ej.: import miDemo from '../assets/demos/mi-demo.webp') y ponla en
 *     "image" (ej.: image: miDemo). También vale una ruta de "public", sin barra inicial.
 *     Si la dejas vacía (image: ''), el marco del navegador sale vacío: procura ponerla siempre.
 *  5. Guarda. El sitio se actualiza solo.
 *
 *  VALORES QUE PUEDES USAR
 *  ────────────────────────
 *  group:        'autos', 'belleza' o 'casa' → en qué grupo de la página de Demos sale.
 *  inPortfolio:  true  → la demo también sale en la portada (lo ideal: 3).
 *                false → solo sale en la página de Demos.
 * ═══════════════════════════════════════════════════════════════════════════
 */

export interface Demo {
  /** Igual al id de sus textos en src/i18n/parts/demos.ts. */
  id: DemoId
  /** Grupo en la página de Demos: autos, belleza o casa (títulos en src/i18n/parts/paginas.ts). */
  group: DemoGroup
  /** Enlace de la demo. Déjalo como '' si todavía no tiene enlace. */
  url: string
  /** Captura de la demo: imagen importada de src/assets/demos/ (o ruta de /public). '' = marco vacío. */
  image: string
  /** Captura para la versión en inglés, si la demo cambia de idioma. Sin ella se usa "image". */
  imageEn?: string
  /** Qué altura de la captura se ve en las tarjetas, en % (0 = arriba). Sirve para que el titular salga entero. */
  focus?: number
  /** Captura horizontal (16:10) solo para la tarjeta, cuando la vertical no enseña lo mejor de la demo. */
  card?: Record<Language, string>
  /** Mostrar también en la portada. */
  inPortfolio: boolean
}

/** Demo que sale elegida al abrir la página de Demos. */
export const FIRST_DEMO: DemoId = 'techos'

/** Captura de una demo en el idioma de la página. */
export const demoImage = (demo: Demo, lang: Language): string => (lang === 'en' && demo.imageEn) || demo.image

/** Captura de la tarjeta: la horizontal si la tiene. */
export const cardImage = (demo: Demo, lang: Language): string => demo.card?.[lang] ?? demoImage(demo, lang)

export const DEMOS: readonly Demo[] = [
  {
    id: 'taller-mecanico',
    group: 'autos',
    url: 'https://mobile-first-momento.lovable.app/',
    image: tallerMecanicoImage,
    focus: 55,
    card: { es: tallerCard, en: tallerCard },
    inPortfolio: true,
  },
  {
    id: 'barberia',
    group: 'belleza',
    url: 'https://silla-lista-barberia.lovable.app',
    image: barberiaImage,
    focus: 16,
    inPortfolio: true,
  },
  {
    id: 'salon-belleza',
    group: 'belleza',
    url: 'https://glow-and-go-lumina.lovable.app',
    image: salonBellezaImage,
    focus: 23,
    inPortfolio: false,
  },
  {
    id: 'unas',
    group: 'belleza',
    url: 'https://siete-vidas-unas.vercel.app/',
    image: unasImage,
    imageEn: unasImageEn,
    card: { es: unasCard, en: unasCardEn },
    inPortfolio: false,
  },
  {
    id: 'techos',
    group: 'casa',
    url: 'https://tejaluna-techos.vercel.app/',
    image: techosImage,
    imageEn: techosImageEn,
    card: { es: techosCard, en: techosCardEn },
    inPortfolio: false,
  },
  {
    id: 'plomeria',
    group: 'casa',
    url: 'https://rio-manso-plomeria.vercel.app/',
    image: plomeriaImage,
    imageEn: plomeriaImageEn,
    inPortfolio: false,
  },
  {
    id: 'jardineria',
    group: 'casa',
    url: 'https://screenshot-shape-shifter-539.lovable.app',
    image: jardineriaImage,
    focus: 16,
    inPortfolio: false,
  },
  {
    id: 'auto-detailing',
    group: 'autos',
    url: 'https://tampa-shine-auto-care.lovable.app',
    image: autoDetailingImage,
    card: { es: detailingCard, en: detailingCardEn },
    inPortfolio: false,
  },
  {
    id: 'wraps',
    group: 'autos',
    url: 'https://anolis-wraps.vercel.app/',
    image: wrapsImage,
    imageEn: wrapsImageEn,
    card: { es: wrapsCard, en: wrapsCardEn },
    inPortfolio: false,
  },
  {
    id: 'remodelacion-casas',
    group: 'casa',
    url: 'https://suncoast-renovation-chat.lovable.app',
    image: remodelacionCasasImage,
    focus: 57,
    inPortfolio: false,
  },
  {
    id: 'hvac-alisio',
    group: 'casa',
    url: 'https://hvac-proyect.vercel.app/',
    image: alisioHvacImageEs,
    imageEn: alisioHvacImage,
    inPortfolio: true,
  },
]
