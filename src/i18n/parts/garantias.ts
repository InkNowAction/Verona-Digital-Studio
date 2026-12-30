/**
 * Textos de la franja "Propiedad y garantías": los sellos de confianza que van debajo de los precios.
 */
export const garantias = {
  es: {
    label: 'Propiedad y garantías',
    items: {
      tuyo: {
        title: '100% tuyo',
        description: 'El dominio, el diseño y el código son del cliente.',
      },
      diseno: {
        title: 'Diseño a tu medida',
        description: 'Adaptado a tu marca: colores, logo, productos y textos.',
      },
      rapido: {
        title: 'Rápido y pensado para el celular',
        description: 'Carga rápido en el celular y está preparado para aparecer en Google.',
      },
      transparente: {
        title: 'Alcance y términos transparentes',
        description: 'Sin cargos ocultos: sabes qué incluye y qué no.',
      },
    },
  },
  en: {
    label: 'Ownership & guarantees',
    items: {
      tuyo: {
        title: '100% yours',
        description: 'The domain, design and code belong to you.',
      },
      diseno: {
        title: 'Designed around you',
        description: 'Adapted to your brand: colors, logo, products and copy.',
      },
      rapido: {
        title: 'Fast and made for phones',
        description: 'Loads fast on phones and is set up to appear on Google.',
      },
      transparente: {
        title: 'Clear scope and terms',
        description: 'No hidden fees: you know what is included and what is not.',
      },
    },
  },
}

/** Ids de los sellos (sus textos están arriba). */
export type GuaranteeId = keyof typeof garantias.es.items
