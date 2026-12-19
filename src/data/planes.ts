import { RefreshCw, Rocket, Sparkles, type LucideIcon } from 'lucide-react'

/**
 * Planes y Google Ads.
 * Edita aquí los precios, los textos y el mensaje de WhatsApp de cada plan.
 * Los textos van sin tecnicismos: el cliente entiende "más llamadas", no "clics" ni "pujas".
 */
export interface Plan {
  id: string
  /** Etiqueta corta sobre el título: "Pago único", "Más Recomendado"… */
  tag: string
  title: string
  /** Precio en grande. */
  price: string
  /** Aclaración junto al precio. */
  priceNote: string
  description: string
  /** Lo que incluye (lista con palomitas). */
  features: readonly string[]
  icon: LucideIcon
  /** El plan que más conviene: se muestra resaltado y va primero en celular. */
  recommended?: boolean
  button: string
  /** Mensaje que queda escrito al abrir WhatsApp. */
  whatsappMessage: string
}

export const PLANS: readonly Plan[] = [
  {
    id: 'setup-inicial',
    tag: 'Pago único',
    title: 'Setup Inicial',
    price: '$300 – $600',
    priceNote: 'USD · una sola vez',
    description: 'Tu cuenta de Google Ads lista para empezar a recibir clientes.',
    features: [
      'Revisamos tu cuenta de Google Ads o la creamos desde cero',
      'Encontramos lo que buscan tus clientes en tu zona',
      'Bloqueamos desde el inicio las búsquedas que no te sirven',
      'Medimos cada llamada y cada formulario que recibes',
      'Anuncios con tu ubicación, teléfono y servicios',
    ],
    icon: Rocket,
    button: 'Cotizar por WhatsApp',
    whatsappMessage: 'Hola, me interesa el Setup Inicial de Google Ads para mi negocio.',
  },
  {
    id: 'combo-web-ads',
    tag: 'Más Recomendado',
    title: 'Combo: Web + Google Ads',
    price: 'Personalizado',
    priceNote: 'te damos el precio según tu negocio',
    description:
      'La solución completa, no anuncios sueltos: una página web hecha para celular que convierte tus visitas en llamadas y mensajes, trabajando junto con tu campaña en Google.',
    features: [
      'Incluye todo el Setup Inicial',
      'Página web enfocada en que te llamen o te escriban',
      'Tu campaña en Google conectada con tu página',
      'Mejoras cada semana para conseguir más clientes',
      'Reporte mensual claro: cuántas llamadas y mensajes recibiste',
    ],
    icon: Sparkles,
    recommended: true,
    button: 'Quiero el Combo Web + Google Ads',
    whatsappMessage: 'Hola, quiero el Combo Web + Google Ads para mi negocio.',
  },
  {
    id: 'manejo-mensual',
    tag: 'Mes a mes',
    title: 'Manejo Mensual',
    price: '$350 – $600',
    priceNote: 'USD al mes',
    description: 'Cuidamos tu campaña para que siga trayendo clientes mientras tú atiendes tu negocio.',
    features: [
      'Revisión y mejoras cada semana',
      'Bloqueo continuo de clics basura y búsquedas que no te sirven',
      'Ajustes de presupuesto para recibir más llamadas',
      'Reporte mensual sencillo y directo',
    ],
    icon: RefreshCw,
    button: 'Cotizar por WhatsApp',
    whatsappMessage: 'Hola, me interesa el Manejo Mensual de mi campaña de Google Ads para mi negocio.',
  },
]

/** Nota de transparencia que va debajo de los planes. */
export const ADS_BUDGET_NOTE = {
  title: 'Sobre el presupuesto de anuncios',
  text: 'El presupuesto en anuncios ($300–$1,000+ al mes) lo pagas directamente a Google con tu propia tarjeta en ads.google.com. Nunca lo cobramos junto con nuestros honorarios ni usamos la tarjeta de la agencia.',
} as const

/** Negocios a los que sirve este servicio. */
export const TARGET_NICHES: readonly string[] = [
  'Salones',
  'Barberías',
  'Auto Detailing',
  'Contratistas',
  'Remodelaciones',
  'HVAC',
]
