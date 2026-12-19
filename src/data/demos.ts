import type { DemoId } from '../i18n/parts/demos'

/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  DEMOS — AQUÍ PONES LOS ENLACES DE TODAS TUS DEMOS
 *
 *  Este archivo guarda el enlace y el aspecto de cada demo. Los textos (nombre,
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
 *  4. (Opcional) Captura de pantalla: guarda la imagen en la carpeta "public/demos"
 *     y escribe la ruta en "image", sin barra inicial (ej.: 'demos/mi-demo.webp').
 *     Si la dejas así:  image: '',  se genera una vista previa automática.
 *  5. Guarda. El sitio se actualiza solo.
 *
 *  VALORES QUE PUEDES USAR
 *  ────────────────────────
 *  layout (diseño de la vista previa automática):
 *     'tienda'     → catálogo de productos (comercios, tiendas, talleres)
 *     'citas'      → reserva de citas (salones, clínicas, consultas)
 *     'servicios'  → página de servicios (empresas, profesionales)
 *
 *  icon (icono del giro del negocio):
 *     taller, belleza, comida, restaurante, pizza, cafe, pasteleria, super,
 *     tienda, salud, clinica, abogado, inmuebles, construccion, transporte,
 *     autos, educacion, gimnasio, mascotas, iglesia, fotos, tecnologia,
 *     limpieza, jardin, eventos, finanzas, hogar, generico
 *
 *  accent (color de la vista previa), en formato '#RRGGBB'.
 *
 *  inPortfolio:  true  → la demo también sale en la sección "Portafolio".
 *                false → solo sale en la sección "Demos".
 * ═══════════════════════════════════════════════════════════════════════════
 */

export const DEMO_LAYOUTS = ['tienda', 'citas', 'servicios'] as const
export type DemoLayout = (typeof DEMO_LAYOUTS)[number]

export const DEMO_ICONS = [
  'taller',
  'belleza',
  'comida',
  'restaurante',
  'pizza',
  'cafe',
  'pasteleria',
  'super',
  'tienda',
  'salud',
  'clinica',
  'abogado',
  'inmuebles',
  'construccion',
  'transporte',
  'autos',
  'educacion',
  'gimnasio',
  'mascotas',
  'iglesia',
  'fotos',
  'tecnologia',
  'limpieza',
  'jardin',
  'eventos',
  'finanzas',
  'hogar',
  'generico',
] as const
export type DemoIcon = (typeof DEMO_ICONS)[number]

export interface Demo {
  /** Igual al id de sus textos en src/i18n/parts/demos.ts. */
  id: DemoId
  /** Enlace de la demo. Déjalo como '' si todavía no tiene enlace. */
  url: string
  /** Captura opcional (ruta dentro de /public, sin barra inicial). '' = vista previa automática. */
  image: string
  /** Color de acento de la vista previa automática. */
  accent: `#${string}`
  icon: DemoIcon
  layout: DemoLayout
  /** Mostrar también en la sección "Portafolio". */
  inPortfolio: boolean
}

export const DEMOS: readonly Demo[] = [
  {
    id: 'taller-mecanico',
    url: 'https://mobile-first-momento.lovable.app/',
    image: '',
    accent: '#FBBF24',
    icon: 'taller',
    layout: 'tienda',
    inPortfolio: true,
  },
  {
    id: 'barberia',
    url: 'https://silla-lista-barberia.lovable.app',
    image: '',
    accent: '#E8B87A',
    icon: 'belleza',
    layout: 'citas',
    inPortfolio: true,
  },
  {
    id: 'salon-belleza',
    url: 'https://glow-and-go-lumina.lovable.app',
    image: '',
    accent: '#C48A92',
    icon: 'belleza',
    layout: 'citas',
    inPortfolio: false,
  },
  {
    id: 'jardineria',
    url: 'https://screenshot-shape-shifter-539.lovable.app',
    image: '',
    accent: '#34D399',
    icon: 'jardin',
    layout: 'servicios',
    inPortfolio: false,
  },
  {
    id: 'auto-detailing',
    url: 'https://tampa-shine-auto-care.lovable.app',
    image: '',
    accent: '#60A5FA',
    icon: 'autos',
    layout: 'servicios',
    inPortfolio: false,
  },
  {
    id: 'remodelacion-casas',
    url: 'https://suncoast-renovation-chat.lovable.app',
    image: '',
    accent: '#D9A05B',
    icon: 'construccion',
    layout: 'servicios',
    inPortfolio: false,
  },
]
