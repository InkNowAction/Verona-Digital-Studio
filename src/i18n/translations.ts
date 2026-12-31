/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  TEXTOS DEL SITIO: ESPAÑOL (es) E INGLÉS (en)
 *
 *  Este archivo junta todos los textos. Están repartidos en carpetas pequeñas
 *  para que sean fáciles de editar (src/i18n/parts/):
 *    inicio.ts                  pestaña, menú, portada, formulario corto, razones
 *    paginas.ts                 Páginas web, Google Ads y Demos: título en Google y textos propios
 *    servicios.ts               las 6 tarjetas de Servicios
 *    paquetes.ts                paquetes de sitio web con sus límites
 *    portafolio.ts              proyecto real y tarjetas del Portafolio
 *    demos.ts                   las 9 demos
 *    proceso-planes.ts          "Cómo trabajamos" y Planes y Google Ads
 *    garantias.ts               franja de sellos de confianza
 *    addons.ts                  tabla de Add-ons
 *    prueba-social.ts           métricas y testimonios (van datos reales)
 *    faq-contacto.ts            Preguntas frecuentes, Contacto, formulario, pie
 *    gracias-cookies.ts         página de gracias y aviso de cookies
 *    legal-privacidad-cookies.ts / legal-accesibilidad-sms.ts   páginas legales
 *
 *  Para cambiar un texto: edítalo en `es` y también su pareja en `en`.
 *  Si falta una clave en `en`, TypeScript marca error al compilar.
 *
 *  Los precios y lo que no es texto están en src/data/ (paquetes.ts, addons.ts…).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { addons } from './parts/addons'
import { demos } from './parts/demos'
import { faqContacto } from './parts/faq-contacto'
import { graciasCookies } from './parts/gracias-cookies'
import { garantias } from './parts/garantias'
import { inicio } from './parts/inicio'
import { legalAccesibilidadSms } from './parts/legal-accesibilidad-sms'
import { legalPrivacidadCookies } from './parts/legal-privacidad-cookies'
import { calculadora } from './parts/calculadora'
import { enganche } from './parts/enganche'
import { paginas } from './parts/paginas'
import { paquetes } from './parts/paquetes'
import { portafolio } from './parts/portafolio'
import { procesoPlanes } from './parts/proceso-planes'
import { pruebaSocial } from './parts/prueba-social'
import { servicios } from './parts/servicios'

export type Language = 'es' | 'en'

const legalEs = { ...legalPrivacidadCookies.es, ...legalAccesibilidadSms.es }
const legalEn: typeof legalEs = { ...legalPrivacidadCookies.en, ...legalAccesibilidadSms.en }

/** Textos en español. Es el molde: define qué textos deben existir. */
export const es = {
  ...inicio.es,
  pages: paginas.es,
  hook: enganche.es,
  calculator: calculadora.es,
  services: servicios.es,
  packages: paquetes.es,
  portfolio: portafolio.es,
  demos: demos.es,
  ...procesoPlanes.es,
  guarantees: garantias.es,
  addons: addons.es,
  metrics: pruebaSocial.es.metrics,
  testimonials: pruebaSocial.es.testimonials,
  ...faqContacto.es,
  gracias: graciasCookies.es.gracias,
  cookieConsent: graciasCookies.es.cookieConsent,
  legal: legalEs,
}

export type Dictionary = typeof es

/** Textos en inglés. Debe tener exactamente las mismas claves que `es`. */
export const en: Dictionary = {
  ...inicio.en,
  pages: paginas.en,
  hook: enganche.en,
  calculator: calculadora.en,
  services: servicios.en,
  packages: paquetes.en,
  portfolio: portafolio.en,
  demos: demos.en,
  ...procesoPlanes.en,
  guarantees: garantias.en,
  addons: addons.en,
  metrics: pruebaSocial.en.metrics,
  testimonials: pruebaSocial.en.testimonials,
  ...faqContacto.en,
  gracias: graciasCookies.en.gracias,
  cookieConsent: graciasCookies.en.cookieConsent,
  legal: legalEn,
}

export const DICTIONARIES: Record<Language, Dictionary> = { es, en }
