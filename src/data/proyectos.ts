import { waLink } from '../lib/site'
// Capturas de Reyes Fish, importadas como archivos del proyecto (Vite las empaqueta).
import reyesFishDesktop from '../assets/portfolio/reyes-fish-desktop.webp'
import reyesFishMobile from '../assets/portfolio/reyes-fish-mobile.webp'

/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  PROYECTOS REALES (sección "Portafolio")
 *
 *  Aquí van los proyectos de clientes que ya están publicados en internet.
 *  Para agregar uno, copia el bloque de Reyes Fish y cambia los datos.
 *
 *  Capturas: guarda las imágenes en "src/assets/portfolio" e impórtalas arriba (como las de Reyes Fish).
 *   - imageDesktop: vista de computadora
 *   - imageMobile:  vista de celular
 * ═══════════════════════════════════════════════════════════════════════════
 */
export interface LiveProject {
  /** Identificador único, en minúsculas y con guiones. */
  id: string
  title: string
  /** Giro del negocio del cliente. */
  niche: string
  /** Qué se hizo, en una línea. */
  headline: string
  description: string
  /** Lo que incluye el proyecto (4 o 5 puntos). */
  features: readonly string[]
  /** Dirección pública del proyecto. */
  url: string
  /** Texto del botón que abre el proyecto. */
  urlLabel: string
  imageDesktop: string
  imageMobile: string
  imageAlt: string
}

export const LIVE_PROJECTS: readonly LiveProject[] = [
  {
    id: 'reyes-fish',
    title: 'Reyes Fish',
    niche: 'Pescadería',
    headline: 'Tienda online y catálogo de pescadería',
    description:
      'Catálogo completo de productos frescos con precios y disponibilidad del día, carrito de compras y pedidos que llegan directo por WhatsApp. El dueño gestiona todo desde su panel de administración.',
    features: [
      'Tienda online con catálogo de productos',
      'Panel de administración',
      'Pedidos por WhatsApp',
      'Diseño móvil de 2 columnas',
      'Optimización SEO para Google',
    ],
    url: 'https://www.reyesfish.com',
    urlLabel: 'Visitar reyesfish.com',
    imageDesktop: reyesFishDesktop,
    imageMobile: reyesFishMobile,
    imageAlt: 'Catálogo de productos de la tienda online de Reyes Fish, visto en una computadora y en un celular',
  },
]

/** WhatsApp con un mensaje que menciona este proyecto. */
export function projectQuoteLink(project: LiveProject): string {
  return waLink(
    `Hola, vi el proyecto "${project.title}" en su portafolio y me interesa una página web parecida para mi negocio.`,
  )
}
