import type { Dictionary } from '../i18n/translations'
import { waLink } from './site'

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

/** Revisa los datos y marca los campos incompletos. */
export function validateLead(values: LeadValues): LeadErrors {
  const digits = values.phone.replace(/\D/g, '')
  return {
    ...(values.name.trim().length < 2 ? { name: true } : {}),
    ...(values.business.trim().length < 2 ? { business: true } : {}),
    ...(digits.length < 10 || digits.length > 15 ? { phone: true } : {}),
    ...(values.service === '' ? { service: true } : {}),
  }
}

/** Convierte los datos del formulario en una solicitud lista para enviar. */
export function createLead(values: LeadValues): Lead {
  const hasCrypto = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
  const id = hasCrypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  return {
    name: values.name.trim(),
    business: values.business.trim(),
    phone: values.phone.trim(),
    service: values.service,
    id,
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
