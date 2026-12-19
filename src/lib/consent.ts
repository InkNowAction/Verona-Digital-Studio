/** Preferencias de cookies del visitante. */
export interface Consent {
  /** Medición y publicidad (Google Ads / Analytics). Nunca se activa sin permiso. */
  marketing: boolean
  /** Fecha en que el visitante tomó la decisión. */
  at: string
}

const KEY = 'vds_consent'

/** El botón "Preferencias de cookies" del pie avisa al aviso de cookies con este evento. */
export const OPEN_CONSENT_EVENT = 'vds:open-consent'

// Si el navegador no permite guardar (modo privado), la decisión vale al menos durante esta visita.
let current: Consent | null | undefined

function readStorage(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const value = JSON.parse(raw) as Partial<Consent>
    return typeof value.marketing === 'boolean'
      ? { marketing: value.marketing, at: typeof value.at === 'string' ? value.at : '' }
      : null
  } catch {
    return null
  }
}

/** Preferencia guardada, o null si el visitante todavía no ha decidido. */
export function readConsent(): Consent | null {
  if (current === undefined) current = readStorage()
  return current
}

/** Guarda la decisión del visitante. */
export function saveConsent(marketing: boolean): Consent {
  current = { marketing, at: new Date().toISOString() }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    // Sin almacenamiento: la decisión vale solo durante esta visita.
  }
  return current
}

/** ¿El visitante aceptó la medición y la publicidad? */
export function hasMarketingConsent(): boolean {
  return readConsent()?.marketing === true
}
