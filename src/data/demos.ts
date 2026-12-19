import { waLink } from '../lib/site'

/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  DEMOS — AQUÍ PONES LOS ENLACES DE TODAS TUS DEMOS
 *
 *  Este es el único archivo que necesitas editar para agregar, cambiar o
 *  quitar demos. Aparecen en la sección "Demos" del sitio.
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  CÓMO AGREGAR UNA DEMO
 *  ──────────────────────
 *  1. Copia un bloque completo { ... } de la lista DEMOS y pégalo al final
 *     (antes del corchete "]" que cierra la lista).
 *  2. Cambia los datos. El "id" debe ser único: minúsculas y guiones.
 *  3. Pega el enlace de tu demo en "url".
 *       → Con enlace:      el botón dice "Abrir demo".
 *       → Sin enlace (""): el botón dice "Pedir demo por WhatsApp".
 *  4. (Opcional) Captura de pantalla: guarda la imagen en la carpeta
 *     "public/demos" y escribe la ruta en "image",
 *     por ejemplo:  image: '/demos/mi-demo.webp'
 *     Si la dejas así:  image: '',  se genera una vista previa automática.
 *  5. Guarda el archivo. El sitio se actualiza solo.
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
  /** Identificador único: minúsculas y guiones. Ej.: 'ferreteria-centro' */
  id: string
  /** Nombre con el que se muestra la demo. */
  title: string
  /** Giro del negocio o etiqueta corta. Ej.: 'Restaurante' */
  niche: string
  /** Qué muestra la demo, en una línea. */
  headline: string
  description: string
  /** Lo que incluye la demo (3 puntos). */
  features: readonly string[]
  /** Enlace de la demo. Déjalo como '' si todavía no tiene enlace. */
  url: string
  /** Captura opcional (ruta dentro de /public). '' = vista previa automática. */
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
    title: 'Taller Mecánico',
    niche: 'Talleres y automoción',
    headline: 'Web de servicios y cotizaciones para talleres mecánicos',
    description:
      'Diseño pensado para talleres: servicios, marcas atendidas, ubicación y cotización directa por WhatsApp.',
    features: ['Catálogo de servicios', 'Cotización por WhatsApp', 'Ubicación y horarios'],
    url: '',
    image: '',
    accent: '#FBBF24',
    icon: 'taller',
    layout: 'tienda',
    inPortfolio: true,
  },
  {
    id: 'salon-unas-barberia',
    title: 'Salón de Uñas / Barbería',
    niche: 'Belleza y cuidado personal',
    headline: 'Web de citas para salones de uñas y barberías',
    description:
      'Presencia elegante para tu salón: menú de servicios, galería de estilos y citas agendadas por WhatsApp.',
    features: ['Menú de servicios con precios', 'Galería de trabajos', 'Citas por WhatsApp'],
    url: '',
    image: '',
    accent: '#F472B6',
    icon: 'belleza',
    layout: 'citas',
    inPortfolio: true,
  },

  // ── Agrega aquí tus nuevas demos ──────────────────────────────────────────
  // {
  //   id: 'mi-nueva-demo',
  //   title: 'Nombre de la demo',
  //   niche: 'Giro del negocio',
  //   headline: 'Qué muestra la demo',
  //   description: 'Descripción corta orientada al cliente.',
  //   features: ['Punto 1', 'Punto 2', 'Punto 3'],
  //   url: 'https://enlace-de-la-demo.com',
  //   image: '',
  //   accent: '#00D4FF',
  //   icon: 'generico',
  //   layout: 'servicios',
  //   inPortfolio: false,
  // },
]

/** WhatsApp: el cliente quiere una página web como esta demo. */
export function demoQuoteLink(demo: Demo): string {
  return waLink(
    `Hola, vi la demo "${demo.title}" en su página y me interesa una página web así para mi negocio.`,
  )
}

/** WhatsApp: el cliente pide ver la demo (se usa cuando todavía no tiene enlace). */
export function demoRequestLink(demo: Demo): string {
  return waLink(`Hola, me gustaría ver la demo de "${demo.title}" que tienen disponible.`)
}
