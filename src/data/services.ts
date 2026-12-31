import { Bot, Building, Database, Globe, LayoutGrid, ShoppingCart, type LucideIcon } from 'lucide-react'
import type { ServiceGroupId, ServiceId } from '../i18n/parts/servicios'
import barberiaCitasImage from '../assets/demos/barberia-citas-es.webp'
import barberiaCitasImageEn from '../assets/demos/barberia-citas-en.webp'
import plomeriaImage from '../assets/demos/plomeria-es.webp'
import plomeriaImageEn from '../assets/demos/plomeria-en.webp'
import reyesFishMobile from '../assets/portfolio/reyes-fish-mobile.webp'

export interface Service {
  id: ServiceId
  icon: LucideIcon
}

/** Los 6 servicios. Sus textos (español e inglés) están en src/i18n/parts/servicios.ts. */
export const SERVICES: readonly Service[] = [
  { id: 'webs-informativas', icon: Globe },
  { id: 'sitios-empresariales', icon: Building },
  { id: 'catalogos-digitales', icon: LayoutGrid },
  { id: 'tiendas-online', icon: ShoppingCart },
  { id: 'sistemas-gestion', icon: Database },
  { id: 'automatizaciones-whatsapp', icon: Bot },
]

export interface ServiceGroup {
  id: ServiceGroupId
  /** Servicios que reúne la tarjeta. */
  services: readonly ServiceId[]
  /** Web que se ve en la captura y se abre al tocarla. */
  url: string
  image: string
  /** Captura para la versión en inglés, si la web cambia de idioma. */
  imageEn?: string
  /** Qué parte de la captura se ve (object-position). */
  position: string
}

/** Las tres tarjetas de la página Páginas web. Entre las tres están los 6 servicios. */
export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    id: 'webs',
    services: ['webs-informativas', 'sitios-empresariales'],
    url: 'https://rio-manso-plomeria.vercel.app/',
    image: plomeriaImage,
    imageEn: plomeriaImageEn,
    position: '50% 0%',
  },
  {
    // Reyes Fish es un cliente real, no una demo: es la única tienda publicada.
    id: 'tiendas',
    services: ['catalogos-digitales', 'tiendas-online'],
    url: 'https://www.reyesfish.com',
    image: reyesFishMobile,
    position: '50% 87%',
  },
  {
    id: 'sistemas',
    services: ['sistemas-gestion', 'automatizaciones-whatsapp'],
    url: 'https://silla-lista-barberia.lovable.app',
    image: barberiaCitasImage,
    imageEn: barberiaCitasImageEn,
    position: '50% 0%',
  },
]
