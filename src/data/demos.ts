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
 *     por ejemplo:  image: 'demos/mi-demo.webp'  (sin barra inicial)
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
    headline: 'Web de servicios y citas para talleres mecánicos',
    description:
      'Servicios con precios claros, citas por WhatsApp, opiniones de clientes y ubicación. Todo para que te elijan antes de abrir el capó.',
    features: ['Servicios y precios claros', 'Citas por WhatsApp', 'Opiniones de clientes'],
    url: 'https://mobile-first-momento.lovable.app/',
    image: '',
    accent: '#FBBF24',
    icon: 'taller',
    layout: 'tienda',
    inPortfolio: true,
  },
  {
    id: 'barberia',
    title: 'Barbería',
    niche: 'Belleza y cuidado personal',
    headline: 'Web de reservas en línea para barberías',
    description:
      'Reserva en segundos: el cliente elige servicio, barbero, día y hora, y recibe su confirmación al instante.',
    features: ['Reserva de cita en línea', 'Cortes y precios claros', 'Galería de estilos'],
    url: 'https://silla-lista-barberia.lovable.app',
    image: '',
    accent: '#E8B87A',
    icon: 'belleza',
    layout: 'citas',
    inPortfolio: true,
  },
  {
    id: 'jardineria',
    title: 'Jardinería y Mantenimiento de Patios',
    niche: 'Jardinería y paisajismo',
    headline: 'Web de servicios y planes de mantenimiento para jardineros',
    description:
      'Muestra tus servicios con el antes y después de tus trabajos y recibe pedidos de estimado gratis por WhatsApp.',
    features: ['Antes y después de tus trabajos', 'Planes de mantenimiento', 'Estimados por WhatsApp'],
    url: 'https://screenshot-shape-shifter-539.lovable.app',
    image: '',
    accent: '#34D399',
    icon: 'jardin',
    layout: 'servicios',
    inPortfolio: false,
  },
  {
    id: 'auto-detailing',
    title: 'Lavado y Detailing de Autos',
    niche: 'Lavado y detailing de autos',
    headline: 'Web de servicios y precios para detailing de autos',
    description:
      'Paquetes de lavado con precios de referencia, galería de resultados y contacto rápido por WhatsApp o teléfono.',
    features: ['Paquetes con precios', 'Galería de resultados', 'Precio por WhatsApp'],
    url: 'https://tampa-shine-auto-care.lovable.app',
    image: '',
    accent: '#60A5FA',
    icon: 'autos',
    layout: 'servicios',
    inPortfolio: false,
  },
  {
    id: 'remodelacion-casas',
    title: 'Remodelación de Casas',
    niche: 'Remodelaciones y contratistas',
    headline: 'Web de cotizaciones para remodelación de casas',
    description:
      'Cocinas, baños y pisos con proyectos terminados, un proceso explicado paso a paso y cotización gratis por WhatsApp.',
    features: ['Proyectos con antes y después', 'Proceso paso a paso', 'Cotización gratis por WhatsApp'],
    url: 'https://suncoast-renovation-chat.lovable.app',
    image: '',
    accent: '#D9A05B',
    icon: 'construccion',
    layout: 'servicios',
    inPortfolio: false,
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
