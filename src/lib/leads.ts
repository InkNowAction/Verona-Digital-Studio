import type { Dictionary } from '../i18n/translations'
import { waLink } from './site'
import { trackConversion } from './track'

// ═══════════════════════════════════════════════════════════════════════════
//  PEGA AQUÍ LA DIRECCIÓN DE TU HOJA DE SOLICITUDES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Dirección de la aplicación web de Google Apps Script que guarda cada solicitud en tu hoja de
 * Google y te avisa por correo (código e instrucciones en scripts/google-apps-script/solicitudes.gs).
 * Termina en /exec. Ej.: 'https://script.google.com/macros/s/AKfy…/exec'
 *
 * Vacía: no se guarda nada y la conversión de Google Ads se cuenta al abrir WhatsApp, como antes.
 * Con dirección: la conversión se cuenta solo cuando la hoja confirma que guardó la solicitud.
 */
export const LEADS_ENDPOINT: string =
  'https://script.google.com/macros/s/AKfycbw44iYCdXzvP65xZujvU_aGOFmK_EdP2Zm1_88pNUItcJxD2UMo4UiaO9PH8QY-RgB1/exec'

/** ¿Las solicitudes se guardan en la hoja de Google? */
export const savesLeads = (): boolean => LEADS_ENDPOINT !== ''

/** Datos que pide el formulario corto del inicio. */
export interface LeadValues {
  name: string
  business: string
  phone: string
  service: string
}

export interface Lead extends LeadValues {
  /** Identificador único del envío. Google Ads lo usa para no contar dos veces la misma solicitud. */
  id: string
}

/** Campos incompletos (los mensajes de error están en src/i18n/parts/inicio.ts). */
export type LeadErrors = Partial<Record<keyof LeadValues, true>>

/** ¿Es un teléfono completo? Entre 10 y 15 dígitos, sin contar espacios, guiones ni paréntesis. */
export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15
}

/** Revisa los datos y marca los campos incompletos. */
export function validateLead(values: LeadValues): LeadErrors {
  return {
    ...(values.name.trim().length < 2 ? { name: true } : {}),
    ...(values.business.trim().length < 2 ? { business: true } : {}),
    ...(isValidPhone(values.phone) ? {} : { phone: true }),
    ...(values.service === '' ? { service: true } : {}),
  }
}

/** Identificador único de una solicitud. Google Ads lo usa para no contar dos veces la misma. */
export function newLeadId(): string {
  const hasCrypto = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
  return hasCrypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

/** Convierte los datos del formulario en una solicitud lista para enviar. */
export function createLead(values: LeadValues): Lead {
  return {
    name: values.name.trim(),
    business: values.business.trim(),
    phone: values.phone.trim(),
    service: values.service,
    id: newLeadId(),
  }
}

/** Mensaje de WhatsApp con el resumen de la solicitud, en el idioma activo. */
export function leadMessage(lead: Lead, t: Dictionary): string {
  const text = t.gracias.message
  return [
    text.intro(lead.name),
    text.business(lead.business),
    text.phone(lead.phone),
    text.service(lead.service),
    text.note,
  ].join('\n')
}

/** Enlace de WhatsApp con el resumen de la solicitud ya escrito. */
export function leadWhatsAppLink(lead: Lead, t: Dictionary): string {
  return waLink(leadMessage(lead, t))
}

/**
 * Abre WhatsApp con el mensaje ya escrito. Si la hoja de solicitudes no está activa, también cuenta
 * aquí la conversión de Google Ads (una sola vez por solicitud). Debe llamarse dentro del toque o clic del visitante: así los bloqueadores de
 * ventanas emergentes lo respetan.
 * Devuelve false si el navegador bloqueó la ventana; quien llama puede volver a ofrecer el enlace.
 */
export function openWhatsAppWith(messageLink: string, leadId: string = newLeadId()): boolean {
  // Con la hoja de solicitudes activa, la conversión la cuenta saveLead al confirmar el guardado.
  if (!savesLeads()) trackConversion(leadId)
  return window.open(messageLink, '_blank', 'noopener,noreferrer') !== null
}

/** Lo que se guarda en la hoja de solicitudes. */
export interface LeadRecord {
  /** Identificador del envío: evita filas y conversiones repetidas. */
  id: string
  /** Formulario de donde viene: 'short' (portada) o 'contact' (sección Contacto). */
  form: 'short' | 'contact'
  lang: string
  name: string
  business: string
  phone: string
  service: string
  message: string
}

/**
 * Envía la solicitud a la hoja de Google y, cuando la hoja confirma que la guardó, cuenta la
 * conversión de Google Ads con el id de la solicitud (una sola vez por solicitud).
 *
 * El envío es un POST "simple" (texto, sin cabeceras propias): el navegador no pide permiso previo y
 * Apps Script responde con {"ok": true}. Se llama junto con openWhatsAppWith, en el mismo toque, sin
 * esperar la respuesta: WhatsApp se abre al instante y la solicitud queda guardada aunque el visitante
 * no llegue a pulsar Enviar.
 *
 * Devuelve true si la hoja la guardó.
 */
export async function saveLead(record: LeadRecord): Promise<boolean> {
  if (!savesLeads()) return false
  try {
    const response = await fetch(LEADS_ENDPOINT, {
      method: 'POST',
      body: JSON.stringify({ ...record, page: window.location.pathname }),
    })
    const result: unknown = response.ok ? await response.json() : null
    const saved = typeof result === 'object' && result !== null && (result as { ok?: unknown }).ok === true
    if (saved) trackConversion(record.id)
    return saved
  } catch {
    // Sin conexión o la hoja no respondió: la solicitud sigue yendo por WhatsApp.
    return false
  }
}
