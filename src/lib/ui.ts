import type { CSSProperties } from 'react'
import { useId } from 'react'
import { cn } from './site'

/** Retraso (en ms) de la aparición suave de un elemento con "data-reveal". */
export function revealDelay(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties
}

/** Id único y válido para gradientes y filtros SVG. */
export function useUid(prefix: string): string {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
}

/* Clases que hacen que un elemento ocupe 1, 2 o 3 columnas de la cuadrícula. */
const SPAN_SM = { 1: 'sm:col-span-1', 2: 'sm:col-span-2' } as const
const SPAN_LG = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3' } as const

/**
 * Para la tarjeta final de una cuadrícula de 2 columnas (tablet) y 3 (escritorio):
 * calcula cuántas columnas debe ocupar para completar la última fila sin huecos.
 * Cuando ocupa más de una columna, su contenido se acomoda en horizontal.
 */
export function lastRowLayout(count: number): { container: string; action: string } {
  const smSpan: 1 | 2 = count % 2 === 0 ? 2 : 1
  const lgRemainder = count % 3
  const lgSpan: 1 | 2 | 3 = lgRemainder === 0 ? 3 : (3 - lgRemainder as 1 | 2)
  const smHorizontal = smSpan === 2
  const lgHorizontal = lgSpan >= 2

  return {
    container: cn(
      SPAN_SM[smSpan],
      SPAN_LG[lgSpan],
      smHorizontal ? 'sm:flex-row sm:items-center sm:justify-between' : 'sm:flex-col',
      lgHorizontal ? 'lg:flex-row lg:items-center lg:justify-between' : 'lg:flex-col',
    ),
    action: cn(smHorizontal ? 'sm:w-auto' : 'sm:w-full', lgHorizontal ? 'lg:w-auto' : 'lg:w-full'),
  }
}
