/** Secciones del sitio. El "id" debe coincidir con el id de cada <section>. */
export interface NavLink {
  id: string
  label: string
}

export const NAV_LINKS: readonly NavLink[] = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'portafolio', label: 'Portafolio' },
  { id: 'demos', label: 'Demos' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'planes', label: 'Planes' },
  { id: 'contacto', label: 'Contacto' },
]
