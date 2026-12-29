import type { DemoId } from '../i18n/parts/demos'
// Capturas de presentación de cada demo (se empaquetan junto con el sitio).
// Los .jpeg de la misma carpeta son los originales: la web usa las copias .webp, que pesan menos.
import barberiaImage from '../assets/demos/barberia.webp'
import autoDetailingImage from '../assets/demos/car-detailing.webp'
import jardineriaImage from '../assets/demos/landscaping.webp'
import tallerMecanicoImage from '../assets/demos/mecanico.webp'
import remodelacionCasasImage from '../assets/demos/renovacion.webp'
import salonBellezaImage from '../assets/demos/salon-de-belleza.webp'
import alisioHvacImage from '../assets/demos/alisio-hvac.webp'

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
 *  inPortfolio:  true  → la demo también sale en la sección "Portafolio".
 *                false → solo sale en la sección "Demos".
 * ═══════════════════════════════════════════════════════════════════════════
 */

export interface Demo {
  /** Igual al id de sus textos en src/i18n/parts/demos.ts. */
  id: DemoId
  /** Enlace de la demo. Déjalo como '' si todavía no tiene enlace. */
  url: string
  /** Captura de la demo: imagen importada de src/assets/demos/ (o ruta de /public). '' = marco vacío. */
  image: string
  /** Mostrar también en la sección "Portafolio". */
  inPortfolio: boolean
}

export const DEMOS: readonly Demo[] = [
  {
    id: 'taller-mecanico',
    url: 'https://mobile-first-momento.lovable.app/',
    image: tallerMecanicoImage,
    inPortfolio: true,
  },
  {
    id: 'barberia',
    url: 'https://silla-lista-barberia.lovable.app',
    image: barberiaImage,
    inPortfolio: true,
  },
  {
    id: 'salon-belleza',
    url: 'https://glow-and-go-lumina.lovable.app',
    image: salonBellezaImage,
    inPortfolio: false,
  },
  {
    id: 'jardineria',
    url: 'https://screenshot-shape-shifter-539.lovable.app',
    image: jardineriaImage,
    inPortfolio: false,
  },
  {
    id: 'auto-detailing',
    url: 'https://tampa-shine-auto-care.lovable.app',
    image: autoDetailingImage,
    inPortfolio: false,
  },
  {
    id: 'remodelacion-casas',
    url: 'https://suncoast-renovation-chat.lovable.app',
    image: remodelacionCasasImage,
    inPortfolio: false,
  },
  {
    id: 'hvac-alisio',
    url: 'https://hvac-proyect.vercel.app/',
    image: alisioHvacImage,
    inPortfolio: false,
  },
]
