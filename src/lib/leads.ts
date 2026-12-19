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

export type LeadErrors = Partial<Record<keyof LeadValues, string>>

/** Revisa los datos y devuelve un mensaje por cada campo incompleto ('' si está bien). */
export function validateLead(values: LeadValues): LeadErrors {
  const digits = values.phone.replace(/\D/g, '')
  return {
    name: values.name.trim().length >= 2 ? '' : 'Escribe tu nombre.',
    business: values.business.trim().length >= 2 ? '' : 'Escribe el nombre de tu negocio.',
    phone: digits.length >= 10 && digits.length <= 15 ? '' : 'Escribe un teléfono válido, ej. 813-555-0100.',
    service: values.service !== '' ? '' : 'Elige el servicio que te interesa.',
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

/** Mensaje de WhatsApp con el resumen de la solicitud. */
export function leadMessage(lead: Lead): string {
  return [
    `Hola, mi nombre es ${lead.name}.`,
    `Negocio: ${lead.business}`,
    `Teléfono: ${lead.phone}`,
    `Servicio que me interesa: ${lead.service}`,
    'Acabo de dejar mis datos en el formulario de su página web.',
  ].join('\n')
}

/** Enlace de WhatsApp con el resumen de la solicitud ya escrito. */
export function leadWhatsAppLink(lead: Lead): string {
  return waLink(leadMessage(lead))
}
