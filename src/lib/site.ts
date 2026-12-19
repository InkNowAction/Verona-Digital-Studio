/**
 * Datos de contacto de Verona Digital Studio.
 * Única fuente de la verdad para el teléfono, WhatsApp y el dominio.
 * Si algo cambia, actualízalo aquí (y en index.html, robots.txt y sitemap.xml).
 */
export const SITE = {
  name: 'Verona Digital Studio',
  tagline: 'Creación de Sitios Web & Sistemas Digitales',
  /** Teléfono como se muestra en pantalla. */
  phoneDisplay: '813-593-7504',
  /** Teléfono en formato internacional (enlaces tel:). */
  phoneE164: '+18135937504',
  /** Número de WhatsApp, con código de país y sin signos. */
  whatsappNumber: '18135937504',
  /** Mensaje inicial, ya en español, para abrir la conversación. */
  whatsappMessage: 'Hola, me interesa información sobre una página web o sistema digital para mi negocio.',
  url: 'https://verona-digital-studio.com',
  domain: 'verona-digital-studio.com',
  location: 'Tampa Bay, Florida',
  audience: 'Negocios locales y latinos en EE. UU.',
} as const

/** Enlace de WhatsApp con un mensaje ya escrito. */
export function waLink(message: string = SITE.whatsappMessage): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** Enlace de llamada directa. */
export const TEL_LINK: string = `tel:${SITE.phoneE164}`

/** Muestra solo el dominio de un enlace: https://www.ejemplo.com/ruta → ejemplo.com */
export function displayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

/** Une clases condicionales: cn('a', cond && 'b') → "a b" */
export function cn(...classes: ReadonlyArray<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
