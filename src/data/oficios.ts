import type { DemoId } from '../i18n/parts/demos'
import type { TradeId } from '../i18n/parts/enganche'

/**
 * Oficios de la vista de ejemplo de la portada, en el orden de los botones. Los textos están en
 * src/i18n/parts/enganche.ts y las fotos en src/components/visuals/SitePreview.tsx.
 */
export const TRADES: readonly TradeId[] = ['barberia', 'techos', 'jardineria']

/** Largo máximo del nombre que se escribe en la portada. */
export const NAME_MAX = 60

/** Palabras que acepta el enlace (?oficio=techos), en español e inglés. */
const ALIASES: Readonly<Record<string, TradeId>> = {
  barberia: 'barberia',
  barber: 'barberia',
  barbershop: 'barberia',
  techos: 'techos',
  roofing: 'techos',
  jardineria: 'jardineria',
  landscaping: 'jardineria',
}

/** Lo mismo para la página de Demos: cada palabra lleva a una de las demos de src/data/demos.ts. */
const DEMO_ALIASES: Readonly<Record<string, DemoId>> = {
  taller: 'taller-mecanico',
  mecanico: 'taller-mecanico',
  autoshop: 'taller-mecanico',
  barberia: 'barberia',
  barber: 'barberia',
  barbershop: 'barberia',
  salon: 'salon-belleza',
  belleza: 'salon-belleza',
  unas: 'unas',
  nails: 'unas',
  manicura: 'unas',
  techos: 'techos',
  techo: 'techos',
  roofing: 'techos',
  plomeria: 'plomeria',
  plumbing: 'plomeria',
  jardineria: 'jardineria',
  landscaping: 'jardineria',
  detailing: 'auto-detailing',
  wraps: 'wraps',
  wrap: 'wraps',
  remodelacion: 'remodelacion-casas',
  remodeling: 'remodelacion-casas',
  hvac: 'hvac-alisio',
  aire: 'hvac-alisio',
}

/** Palabra del enlace, sin tildes ni mayúsculas. */
function tradeWord(search: string): string {
  const params = new URLSearchParams(search)
  return (params.get('oficio') ?? params.get('trade') ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

/** Oficio que trae el enlace, para los SMS: https://verona-digital-studio.com/?oficio=techos */
export function tradeFromUrl(search: string): TradeId | undefined {
  const word = tradeWord(search)
  return Object.hasOwn(ALIASES, word) ? ALIASES[word] : undefined
}

/** Demo que trae el enlace: https://verona-digital-studio.com/demos/?oficio=barberia */
export function demoFromUrl(search: string): DemoId | undefined {
  const word = tradeWord(search)
  return Object.hasOwn(DEMO_ALIASES, word) ? DEMO_ALIASES[word] : undefined
}
