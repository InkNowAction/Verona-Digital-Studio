/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  TEXTOS DEL SITIO: ESPAÑOL (es) E INGLÉS (en)
 *
 *  Este archivo junta todos los textos. Están repartidos en carpetas pequeñas
 *  para que sean fáciles de editar (src/i18n/parts/):
 *    inicio.ts                  pestaña, menú, portada, formulario corto, razones
 *    servicios.ts               las 6 tarjetas de Servicios
 *    portafolio.ts              proyecto real y tarjetas del Portafolio
 *    demos.ts                   las 6 demos
 *    proceso-planes.ts          "Cómo trabajamos" y Planes y Google Ads
 *    garantias-addons.ts        Propiedad y garantías y la tabla de Add-ons
 *    faq-contacto.ts            Preguntas frecuentes, Contacto, formulario, pie
 *    gracias-cookies.ts         página de gracias y aviso de cookies
 *    legal-privacidad-cookies.ts / legal-accesibilidad-sms.ts   páginas legales
 *
 *  Para cambiar un texto: edítalo en `es` y también su pareja en `en`.
 *  Si falta una clave en `en`, TypeScript marca error al compilar.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { demos } from './parts/demos'
import { faqContacto } from './parts/faq-contacto'
import { graciasCookies } from './parts/gracias-cookies'
import { garantiasAddons } from './parts/garantias-addons'
import { inicio } from './parts/inicio'
import { legalAccesibilidadSms } from './parts/legal-accesibilidad-sms'
import { legalPrivacidadCookies } from './parts/legal-privacidad-cookies'
import { portafolio } from './parts/portafolio'
import { procesoPlanes } from './parts/proceso-planes'
import { servicios } from './parts/servicios'

export type Language = 'es' | 'en'

const legalEs = { ...legalPrivacidadCookies.es, ...legalAccesibilidadSms.es }
const legalEn: typeof legalEs = { ...legalPrivacidadCookies.en, ...legalAccesibilidadSms.en }

/** Textos en español. Es el molde: define qué textos deben existir. */
export const es = {
  ...inicio.es,
  services: servicios.es,
  portfolio: portafolio.es,
  demos: demos.es,
  ...procesoPlanes.es,
  ...garantiasAddons.es,
  ...faqContacto.es,
  gracias: graciasCookies.es.gracias,
  cookieConsent: graciasCookies.es.cookieConsent,
  legal: legalEs,
}

export type Dictionary = typeof es

/** Textos en inglés. Debe tener exactamente las mismas claves que `es`. */
export const en: Dictionary = {
  ...inicio.en,
  services: servicios.en,
  portfolio: portafolio.en,
  demos: demos.en,
  ...procesoPlanes.en,
  ...garantiasAddons.en,
  ...faqContacto.en,
  gracias: graciasCookies.en.gracias,
  cookieConsent: graciasCookies.en.cookieConsent,
  legal: legalEn,
}

export const DICTIONARIES: Record<Language, Dictionary> = { es, en }
