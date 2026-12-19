import type { LucideIcon } from 'lucide-react'
import { Languages, MapPin, Search, Smartphone } from 'lucide-react'

export interface Reason {
  title: string
  description: string
  icon: LucideIcon
}

/** Por qué elegir Verona Digital Studio (franja bajo el inicio). */
export const REASONS: readonly Reason[] = [
  {
    title: 'Pensado para el celular',
    description: 'Tus clientes te buscan desde el teléfono. Tu web se ve perfecta ahí.',
    icon: Smartphone,
  },
  {
    title: 'Listo para Google',
    description: 'Estructura y contenido optimizados para que te encuentren.',
    icon: Search,
  },
  {
    title: 'Atención 100% en español',
    description: 'Hablamos tu idioma de principio a fin, sin tecnicismos.',
    icon: Languages,
  },
  {
    title: 'Negocios locales y latinos',
    description: 'Hecho para empresas de Tampa Bay y de toda la comunidad latina en EE. UU.',
    icon: MapPin,
  },
]
