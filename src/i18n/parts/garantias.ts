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
        title: 'Diseño 100% a medida',
        description: 'Sin plantillas genéricas reutilizadas.',
      },
      rapido: {
        title: 'Rápido y pensado para el celular',
        description: 'Carga rápido en celulares y está optimizado para aparecer en Google.',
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
        title: '100% custom design',
        description: 'No generic, reused templates.',
      },
      rapido: {
        title: 'Fast and mobile-first',
        description: 'Loads fast on phones and is optimized to show up on Google.',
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
