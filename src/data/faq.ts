import type { FaqId } from '../i18n/parts/faq-contacto'

/**
 * Preguntas frecuentes de cada página, en el orden del acordeón.
 * Las preguntas y respuestas están en src/i18n/parts/faq-contacto.ts, en español e inglés.
 */
export const FAQ_HOME: readonly FaqId[] = ['precio-inicial', 'como-se-paga', 'tiempo-de-entrega', 'bilingue']

export const FAQ_WEB: readonly FaqId[] = [
  'como-se-paga',
  'precio-inicial',
  'tiempo-de-entrega',
  'mejorar-web-actual',
  'soporte-mensual',
  'bilingue',
]

export const FAQ_ADS: readonly FaqId[] = ['presupuesto-google-ads', 'soporte-mensual']
