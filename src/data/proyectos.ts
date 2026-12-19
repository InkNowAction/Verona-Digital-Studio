// Capturas de Reyes Fish, importadas como archivos del proyecto (Vite las empaqueta).
import reyesFishDesktop from '../assets/portfolio/reyes-fish-desktop.webp'
import reyesFishMobile from '../assets/portfolio/reyes-fish-mobile.webp'

/**
 * PROYECTOS REALES (sección "Portafolio"): clientes que ya están publicados en internet.
 * Aquí van solo el enlace y las capturas; los textos están en src/i18n/parts/portafolio.ts.
 * Para agregar uno: guarda sus capturas en "src/assets/portfolio", impórtalas arriba
 * y agrega sus textos en ese archivo (en español e inglés).
 */
export interface LiveProject {
  id: string
  /** Dirección pública del proyecto. */
  url: string
  imageDesktop: string
  imageMobile: string
}

export const LIVE_PROJECTS: readonly LiveProject[] = [
  {
    id: 'reyes-fish',
    url: 'https://www.reyesfish.com',
    imageDesktop: reyesFishDesktop,
    imageMobile: reyesFishMobile,
  },
]
