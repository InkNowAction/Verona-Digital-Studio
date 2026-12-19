import type { AddonId } from '../i18n/parts/garantias-addons'

/**
 * Add-ons: mejoras puntuales que se contratan por separado (sección "addons").
 * Este es el orden de la tabla. Los textos y el mensaje de WhatsApp de cada fila están en
 * src/i18n/parts/garantias-addons.ts.
 */
export const ADDON_IDS: readonly AddonId[] = [
  'accesibilidad',
  'cookies',
  'google-business',
  'landing',
  'whatsapp-sms',
  'entrega-expres',
]
