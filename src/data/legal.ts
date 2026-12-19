import type { legalAccesibilidadSms } from '../i18n/parts/legal-accesibilidad-sms'
import type { legalPrivacidadCookies } from '../i18n/parts/legal-privacidad-cookies'

/**
 * Páginas legales del sitio, en el orden en que aparecen en el pie.
 * Sus textos (español e inglés) están en src/i18n/parts/legal-privacidad-cookies.ts
 * y src/i18n/parts/legal-accesibilidad-sms.ts, y son un borrador pendiente de revisión legal.
 */
export type LegalId = keyof typeof legalPrivacidadCookies.es | keyof typeof legalAccesibilidadSms.es

export const LEGAL_IDS: readonly LegalId[] = ['privacidad', 'cookies', 'accesibilidad', 'sms']
