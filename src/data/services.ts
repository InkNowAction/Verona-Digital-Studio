import { Bot, Building, Database, Globe, LayoutGrid, ShoppingCart, type LucideIcon } from 'lucide-react'
import type { ServiceGroupId, ServiceId } from '../i18n/parts/servicios'
import barberiaCitasImage from '../assets/demos/barberia-citas-es.webp'
import barberiaCitasImageEn from '../assets/demos/barberia-citas-en.webp'
import webImage from '../assets/demos/servicio-web-es.webp'
import webImageEn from '../assets/demos/servicio-web-en.webp'
import tiendaImage from '../assets/demos/servicio-tienda.webp'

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
}

/** Las tres tarjetas de la página Páginas web. Entre las tres están los 6 servicios. */
export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    id: 'webs',
    services: ['webs-informativas', 'sitios-empresariales'],
    url: 'https://rio-manso-plomeria.vercel.app/',
    image: webImage,
    imageEn: webImageEn,
  },
  {
    // Reyes Fish es un cliente real, no una demo: es la única tienda publicada.
    id: 'tiendas',
    services: ['catalogos-digitales', 'tiendas-online'],
    url: 'https://www.reyesfish.com',
    image: tiendaImage,
  },
  {
    id: 'sistemas',
    services: ['sistemas-gestion', 'automatizaciones-whatsapp'],
    url: 'https://silla-lista-barberia.lovable.app',
    image: barberiaCitasImage,
    imageEn: barberiaCitasImageEn,
  },
]
