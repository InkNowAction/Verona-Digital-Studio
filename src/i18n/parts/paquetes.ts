/**
 * Textos de la sección Paquetes (precios escalonados de sitios web).
 * Los precios NO van aquí: están en src/data/paquetes.ts porque son iguales en los dos idiomas.
 *
 * ⚠ Borrador: los límites (páginas y rondas de revisiones) son una propuesta.
 *   Confírmalos o cámbialos antes de publicar.
 */
export const paquetes = {
  es: {
    eyebrow: 'Paquetes',
    titleA: 'Un paquete claro',
    titleB: 'para cada etapa',
    lead: 'Elige tu punto de partida. Cada paquete dice por escrito lo que incluye, y todos se ven bien y cargan rápido en el celular.',
    popular: 'Recomendado',
    start: 'Empezar proyecto',
    request: 'Solicitar cotización',
    items: {
      starter: {
        name: 'Starter',
        subtitle: 'Presencia',
        tagline: 'Para aparecer en Google con una página clara que te trae clientes.',
        limit: 'Hasta 3 secciones o páginas · 2 rondas de revisiones',
        features: [
          'Diseño hecho a medida, pensado primero para el celular',
          'Formulario de contacto o de cotización',
          'Lo básico para que te encuentren en Google en tu ciudad (SEO local)',
          'Botón directo a tu WhatsApp y tu teléfono',
        ],
        priceFallback: 'Consultar precio',
        cta: 'start',
        message: 'Hola, quiero empezar un proyecto con el paquete Starter.',
      },
      growth: {
        name: 'Growth',
        subtitle: 'Más clientes por servicio',
        tagline: 'Para que te encuentren por cada servicio que vendes y te pidan precio desde la web.',
        limit: 'Hasta 6 páginas · 3 rondas de revisiones',
        features: [
          'Todo lo del paquete Starter',
          'Una página para cada servicio principal, preparada para Google',
          'Sitio en inglés y español',
          'Formulario que pregunta lo necesario para que des precio rápido',
          'Cobro de depósitos o pagos en línea con Stripe',
          'Tu agenda de citas conectada (Square, Booksy u otra)',
        ],
        priceFallback: 'Consultar precio',
        cta: 'start',
        message: 'Hola, quiero empezar un proyecto con el paquete Growth.',
      },
      ecommerce: {
        name: 'E-commerce',
        subtitle: 'Tienda o catálogo',
        tagline: 'Para vender en línea las 24 horas con una tienda que tú mismo administras.',
        limit: 'Hasta 30 productos · 3 rondas de revisiones',
        features: [
          'Tienda en línea con carrito y pagos',
          'Gestión de inventario y combos',
          'Panel para productos y pedidos',
          'Todo lo del paquete Starter',
        ],
        priceFallback: 'Consultar precio',
        cta: 'start',
        message: 'Hola, quiero empezar un proyecto con el paquete E-commerce.',
      },
      custom: {
        name: 'Custom',
        subtitle: 'Automatización a medida',
        tagline: 'Para procesos únicos: apps instalables en el celular, integraciones y flujos automáticos.',
        limit: 'Alcance definido contigo',
        features: [
          'Apps que se instalan en el celular desde tu web',
          'Integraciones con tus herramientas',
          'Flujos automáticos de citas, cobros y avisos',
          'Soporte y mantenimiento a medida',
        ],
        priceFallback: 'A medida',
        cta: 'request',
        message: 'Hola, quiero solicitar una cotización para un proyecto a medida.',
      },
    },
  },
  en: {
    eyebrow: 'Packages',
    titleA: 'A clear package',
    titleB: 'for every stage',
    lead: 'Pick your starting point. Every package spells out what it includes, and all of them look right and load fast on phones.',
    popular: 'Recommended',
    start: 'Start Project',
    request: 'Request Quote',
    items: {
      starter: {
        name: 'Starter',
        subtitle: 'Online presence',
        tagline: 'To show up on Google with a clear page that brings in customers.',
        limit: 'Up to 3 sections or pages · 2 revision rounds',
        features: [
          'Custom design, made for phones first',
          'Contact or quote form',
          'The basics so people in your area find you on Google (local SEO)',
          'Direct button to your WhatsApp and phone',
        ],
        priceFallback: 'Ask for pricing',
        cta: 'start',
        message: 'Hi, I want to start a project with the Starter package.',
      },
      growth: {
        name: 'Growth',
        subtitle: 'More clients per service',
        tagline: 'So people find you for each service you offer and ask for a price right on your site.',
        limit: 'Up to 6 pages · 3 revision rounds',
        features: [
          'Everything in the Starter package',
          'A page for each main service, built for Google',
          'Site in English and Spanish',
          'A form that asks what you need to quote fast',
          'Take deposits or payments online with Stripe',
          'Your booking calendar connected (Square, Booksy or other)',
        ],
        priceFallback: 'Ask for pricing',
        cta: 'start',
        message: 'Hi, I want to start a project with the Growth package.',
      },
      ecommerce: {
        name: 'E-commerce',
        subtitle: 'Store or catalog',
        tagline: 'To sell online around the clock with a store you manage yourself.',
        limit: 'Up to 30 products · 3 revision rounds',
        features: [
          'Online store with cart and payments',
          'Inventory and bundle management',
          'Panel for products and orders',
          'Everything in the Starter package',
        ],
        priceFallback: 'Ask for pricing',
        cta: 'start',
        message: 'Hi, I want to start a project with the E-commerce package.',
      },
      custom: {
        name: 'Custom',
        subtitle: 'Custom automation',
        tagline: 'For unique processes: installable phone apps, integrations and automated workflows.',
        limit: 'Scope defined with you',
        features: [
          'Apps that install on a phone from your website',
          'Integrations with your tools',
          'Automated booking, billing and reminder flows',
          'Custom support and maintenance',
        ],
        priceFallback: 'Custom',
        cta: 'request',
        message: "Hi, I'd like to request a quote for a custom project.",
      },
    },
  },
}

/** Ids de los paquetes (cada uno tiene sus textos arriba). */
export type PackageId = keyof typeof paquetes.es.items
