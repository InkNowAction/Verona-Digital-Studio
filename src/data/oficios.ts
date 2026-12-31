import type { TradeId } from '../i18n/parts/enganche'

/**
 * Oficios de la vista de ejemplo de la portada, en el orden de los botones. Los textos están en
 * src/i18n/parts/enganche.ts y los dibujos en src/components/visuals/SitePreview.tsx.
 */
export const TRADES: readonly TradeId[] = ['barberia', 'techos', 'plomeria']

/** Largo máximo del nombre que se escribe en la portada. */
export const NAME_MAX = 60

/** Palabras que acepta el enlace (?oficio=techos), en español e inglés. */
const ALIASES: Readonly<Record<string, TradeId>> = {
  barberia: 'barberia',
  barber: 'barberia',
  barbershop: 'barberia',
  techos: 'techos',
  roofing: 'techos',
  plomeria: 'plomeria',
  plumbing: 'plomeria',
}

/** Oficio que trae el enlace, para los SMS: https://verona-digital-studio.com/?oficio=techos */
export function tradeFromUrl(search: string): TradeId | undefined {
  const params = new URLSearchParams(search)
  const value = (params.get('oficio') ?? params.get('trade') ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
  return Object.hasOwn(ALIASES, value) ? ALIASES[value] : undefined
}
