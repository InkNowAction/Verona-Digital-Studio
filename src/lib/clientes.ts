/** Cuenta de la calculadora de Google Ads. Todo en centavos para que los decimales no fallen. */

/** Tope de lo que se muestra: por encima, la cuenta ya no ayuda a decidir. */
export const CLIENTS_MAX = 100

/**
 * Lee la cantidad escrita: "300", "$1,500", "1.500", "99.50" o "99,50".
 * Una coma o un punto con tres cifras detrás separa miles; con una o dos, decimales.
 */
export function parseMoney(text: string): number | undefined {
  const clean = text.replace(/[$\s]/g, '')
  if (!/^\d[\d.,]*$/.test(clean)) return undefined
  const decimals = /[.,](\d{1,2})$/.exec(clean)
  const whole = (decimals ? clean.slice(0, decimals.index) : clean).replace(/[.,]/g, '')
  const value = Number(`${whole}.${decimals?.[1] ?? '0'}`)
  return Number.isFinite(value) && value > 0 ? value : undefined
}

/** Clientes al mes que cubren el gasto, redondeado hacia arriba. */
export function clientsToCover(perClient: number | undefined, monthlyCost: number): number | undefined {
  const cents = Math.round((perClient ?? 0) * 100)
  return cents > 0 ? Math.ceil(Math.round(monthlyCost * 100) / cents) : undefined
}

/** $1,500 o $99.50 */
export function money(value: number): string {
  const digits = Number.isInteger(value) ? 0 : 2
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`
}
