/**
 * Medición de resultados de tus campañas (Google Ads y Google Analytics).
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. Cada clic en "Llamar" o "WhatsApp" y cada formulario enviado ya se registra
 *    solo en todo el sitio con trackEvent(). No tienes que hacer nada.
 * 2. Para que Google Ads cuente tus clientes nuevos, pega abajo tus dos datos
 *    de conversión. Te los da Google Ads en:
 *    Objetivos → Conversión → tu conversión → "Ver instrucciones del evento".
 *    Mientras estén vacíos no se carga nada de Google.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { hasMarketingConsent } from './consent'

/** ← PEGA AQUÍ tu ID de conversión de Google Ads. Formato: 'AW-123456789' */
export const GOOGLE_ADS_CONVERSION_ID = ''

/** ← PEGA AQUÍ tu etiqueta de conversión (conversion label). Texto corto, ej. 'AbCdEfGh' */
export const GOOGLE_ADS_CONVERSION_LABEL = ''

export type TrackEventName =
  | 'click_call'
  | 'click_whatsapp'
  | 'submit_lead'
  | 'click_scroll_top'
  | 'switch_language'
export type TrackParams = Record<string, string | number | boolean>


interface TrackingWindow {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

function trackingWindow(): TrackingWindow {
  return window as TrackingWindow
}

/**
 * Carga la etiqueta de Google (gtag.js) una sola vez.
 * No hace nada mientras falte el ID de conversión o el visitante no haya aceptado
 * la medición en el aviso de cookies.
 */
export function loadGoogleTag(): void {
  const source = trackingWindow()
  if (GOOGLE_ADS_CONVERSION_ID === '' || source.gtag || !hasMarketingConsent()) return

  const dataLayer: unknown[] = (source.dataLayer ??= [])
  // Misma definición que usa el snippet oficial de Google.
  source.gtag = function (..._args: unknown[]) {
    dataLayer.push(arguments as unknown)
  }
  source.gtag('js', new Date())
  source.gtag('config', GOOGLE_ADS_CONVERSION_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_CONVERSION_ID}`
  document.head.append(script)
}

/**
 * Registra una acción del visitante:
 *   'click_call'      → tocó un botón "Llamar"
 *   'click_whatsapp'  → tocó un botón de WhatsApp
 *   'submit_lead'     → envió el formulario
 *   'click_scroll_top' → usó el botón para volver al inicio
 */
export function trackEvent(event: TrackEventName, params: TrackParams = {}): void {
  const source = trackingWindow()
  // Cola estándar de Google: también la lee Google Tag Manager si lo instalas más adelante.
  const dataLayer: unknown[] = (source.dataLayer ??= [])

  if (source.gtag) {
    // "beacon": el registro se envía aunque el teléfono abra otra app al tocar el botón.
    source.gtag('event', event, { ...params, transport_type: 'beacon' })
  } else {
    dataLayer.push({ event, ...params })
  }
}

/**
 * Conversión de Google Ads: cuenta un cliente nuevo que envió el formulario.
 * Se dispara una sola vez, en la página de gracias (/gracias).
 *
 *   gtag('event', 'conversion', {
 *     send_to: 'AW-XXXXXXXXXX/ETIQUETA',   ← se arma con los dos datos de arriba
 *     value: 1.0,
 *     currency: 'USD',
 *     transaction_id: '…',                 ← evita contar dos veces el mismo envío
 *   })
 */
export function trackConversion(transactionId: string): void {
  // Aún sin datos: no se envía nada a Google.
  if (GOOGLE_ADS_CONVERSION_ID === '' || GOOGLE_ADS_CONVERSION_LABEL === '') return

  trackingWindow().gtag?.('event', 'conversion', {
    send_to: `${GOOGLE_ADS_CONVERSION_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
    value: 1.0,
    currency: 'USD',
    transaction_id: transactionId,
  })
}
