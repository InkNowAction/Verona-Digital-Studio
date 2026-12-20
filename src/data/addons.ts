import type { AddonId } from '../i18n/parts/addons'

export interface Addon {
  id: AddonId
  /** Precio adicional tal como se muestra (ej.: '+$500'). '' = no se muestra precio. */
  price: string
}

/**
 * Add-ons en el orden de la tabla. Sus textos y el mensaje de WhatsApp de cada fila están
 * en src/i18n/parts/addons.ts. Los precios son iguales en los dos idiomas y van aquí.
 *
 * ⚠ Referenciales: promedio de mercado 2026 en su extremo económico. Ajusta cada cifra a tu
 *   tarifa real antes de publicar. "+$500" de la entrega prioritaria vino del ejemplo del pedido.
 */
export const ADDONS: readonly Addon[] = [
  { id: 'entrega-expres', price: '+$500' },
  { id: 'soporte-bilingue', price: '+$350' },
  { id: 'reservas-online', price: '+$450' },
  { id: 'pagos-stripe', price: '+$500' },
  { id: 'formularios-cotizacion', price: '+$350' },
  { id: 'accesibilidad', price: '+$450' },
  { id: 'cookies', price: '+$300' },
  { id: 'google-business', price: '+$150' },
  { id: 'landing', price: '+$250' },
  { id: 'whatsapp-sms', price: '+$400' },
]
