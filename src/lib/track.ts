/**
 * Medición de resultados de tus campañas (Google Ads y Google Analytics).
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. Cada clic en "Llamar" o "WhatsApp" y cada formulario enviado ya se registra
 *    solo en todo el sitio con trackEvent(). No tienes que hacer nada.
 * 2. CONVERSIÓN DE GOOGLE ADS (un cliente nuevo): se cuenta una sola vez por solicitud.
 *    - Con la hoja de solicitudes activa (LEADS_ENDPOINT en src/lib/leads.ts): cuando la hoja
 *      confirma que guardó lo enviado en el formulario corto o en el de contacto.
 *    - Sin ella: al enviar cualquiera de los dos formularios o al tocar "Enviar por WhatsApp" en la
 *      página de gracias, que es cuando se abre WhatsApp.
 * 3. Para que Google Ads la cuente, pega abajo tus dos datos de conversión. Te los da
 *    Google Ads al crear la conversión del sitio web (objetivo "Enviar formulario de clientes
 *    potenciales", configurada a mano): en "Configuración de la etiqueta", el fragmento del evento
 *    trae send_to: 'AW-123456789/AbCdEfGh'. Lo de antes de la barra es el ID y lo de después,
 *    la etiqueta.
 *    Mientras estén vacíos no se carga nada de Google.
 * 4. Opcional: dos conversiones secundarias para los toques en "Llamar" y "WhatsApp"
 *    (GOOGLE_ADS_CALL_CLICK_LABEL y GOOGLE_ADS_WHATSAPP_CLICK_LABEL). Usan el mismo ID.
 * 5. Las llamadas desde el botón del anuncio no necesitan código: se miden en Google Ads con
 *    la conversión "Llamadas desde anuncios" (duración mínima: 60 segundos).
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { hasMarketingConsent } from './consent'

// ═══════════════════════════════════════════════════════════════════════════
//  PEGA AQUÍ TUS DOS DATOS DE CONVERSIÓN DE GOOGLE ADS
// ═══════════════════════════════════════════════════════════════════════════

/** ID de conversión de Google Ads. Formato: 'AW-123456789' */
export const GOOGLE_ADS_CONVERSION_ID: string = 'AW-18667435776'

/** Etiqueta de conversión (conversion label). Texto corto, ej. 'AbCdEfGh' */
export const GOOGLE_ADS_CONVERSION_LABEL: string = '2NFhCILkktkdEIDuqcVF'

/**
 * Opcional: etiquetas de dos conversiones secundarias, una para cada toque en "Llamar" y otra
 * para cada toque en "WhatsApp". Créalas en Google Ads como conversiones del sitio web con el
 * objetivo "Contacto" y márcalas como secundarias (solo para observar, no para pujar).
 * Vacías = esos toques no se envían como conversión (siguen registrándose con trackEvent).
 */
export const GOOGLE_ADS_CALL_CLICK_LABEL = ''
export const GOOGLE_ADS_WHATSAPP_CLICK_LABEL = ''

export type TrackEventName =
  | 'click_call'
  | 'click_whatsapp'
  | 'submit_lead'
  | 'click_scroll_top'
  | 'switch_language'
export type TrackParams = Record<string, string | number | boolean>

/** Qué etiqueta de conversión secundaria corresponde a cada acción. */
const CLICK_CONVERSION_LABEL: Partial<Record<TrackEventName, string>> = {
  click_call: GOOGLE_ADS_CALL_CLICK_LABEL,
  click_whatsapp: GOOGLE_ADS_WHATSAPP_CLICK_LABEL,
}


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

    // Toques en "Llamar" o "WhatsApp": también como conversión secundaria, si ya pegaste su etiqueta.
    const label = CLICK_CONVERSION_LABEL[event]
    if (label && GOOGLE_ADS_CONVERSION_ID !== '') {
      source.gtag('event', 'conversion', {
        send_to: `${GOOGLE_ADS_CONVERSION_ID}/${label}`,
        transport_type: 'beacon',
      })
    }
  } else {
    dataLayer.push({ event, ...params })
  }
}

const COUNTED_KEY = 'vds_conversion'

/** Dice si esta solicitud ya se contó en la pestaña actual y la deja marcada. */
function alreadyCounted(transactionId: string): boolean {
  try {
    if (window.sessionStorage.getItem(COUNTED_KEY) === transactionId) return true
    window.sessionStorage.setItem(COUNTED_KEY, transactionId)
  } catch {
    // Sin almacenamiento: no pasa nada, cada solicitud trae su propio id.
  }
  return false
}

/**
 * Conversión de Google Ads: cuenta un cliente nuevo. La llaman saveLead (cuando la hoja de
 * solicitudes confirma el guardado) u openWhatsAppWith (si no hay hoja), ambas en src/lib/leads.ts.
 * Se dispara una sola vez por solicitud.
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
  if (alreadyCounted(transactionId)) return

  // "beacon": el registro sale aunque el teléfono abra WhatsApp en ese mismo instante.
  trackingWindow().gtag?.('event', 'conversion', {
    send_to: `${GOOGLE_ADS_CONVERSION_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
    value: 1.0,
    currency: 'USD',
    transaction_id: transactionId,
    transport_type: 'beacon',
  })
}
