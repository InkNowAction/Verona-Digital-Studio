import type { AddonId } from '../i18n/parts/addons'

export interface Addon {
  id: AddonId
  /** Precio adicional tal como se muestra (ej.: '+$500'). '' = no se muestra precio. */
  price: string
  /** Servicio mensual (no un extra puntual): el precio se muestra seguido de "/ mes" o "/ mo". */
  monthly?: boolean
}

/**
 * Add-ons en el orden de la tabla. Sus textos y el mensaje de WhatsApp de cada fila están
 * en src/i18n/parts/addons.ts. Los precios son iguales en los dos idiomas y van aquí.
 *
 * Precios definidos para la oferta vigente y compartidos por los dos idiomas.
 */
export const ADDONS: readonly Addon[] = [
  { id: 'entrega-expres', price: '+$300' },
  { id: 'soporte-bilingue', price: '+$100' },
  { id: 'reservas-online', price: '+$300' },
  { id: 'pagos-stripe', price: '+$400' },
  { id: 'formularios-cotizacion', price: '+$250' },
  { id: 'accesibilidad', price: '+$300' },
  { id: 'cookies', price: '+$100' },
  { id: 'google-business', price: '+$100' },
  { id: 'landing', price: '+$100' },
  { id: 'whatsapp-sms', price: '+$400' },
  // Mantenimiento del sitio después de la entrega: es mensual, no un extra que se suma al paquete.
  { id: 'mantenimiento-opcional', price: '$49 – $99', monthly: true },
]
