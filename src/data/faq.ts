import type { FaqId } from '../i18n/parts/faq-contacto'

/**
 * Preguntas frecuentes (sección "faq"). Este es el orden del acordeón.
 * Las preguntas y respuestas están en src/i18n/parts/faq-contacto.ts, en español e inglés.
 * Son un borrador: revísalas y ajústalas a cómo trabaja tu negocio.
 */
export const FAQ_IDS: readonly FaqId[] = [
  'precio-inicial',
  'como-se-paga',
  'mejorar-web-actual',
  'presupuesto-google-ads',
  'tiempo-de-entrega',
  'soporte-mensual',
  'bilingue',
]
