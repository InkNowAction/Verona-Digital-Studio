import { useEffect, useState } from 'react'

/** Año actual. El HTML compilado trae el año de la compilación y aquí se pone al día si ya cambió. */
export function CurrentYear() {
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <>{year}</>
}
