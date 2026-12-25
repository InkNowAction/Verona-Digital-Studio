/** Textos de la sección Demos: encabezado, botones y las 7 demos. */
export const demos = {
  es: {
    eyebrow: 'Demos disponibles',
    titleA: 'Mira cómo se vería tu negocio',
    titleB: 'en línea',
    lead: 'Demos listas para explorar. Elige la que se parezca a tu giro y la adaptamos a tu marca: colores, logo, productos y texto.',
    preview: 'Vista previa',
    previewAlt: (title: string) => `Vista previa de la demo ${title}`,
    open: 'Abrir demo',
    request: 'Pedir demo',
    quoteMessage: (title: string) =>
      `Hola, vi la demo "${title}" en su página y me interesa una página web así para mi negocio.`,
    requestMessage: (title: string) =>
      `Hola, me gustaría ver la demo de "${title}" que tienen disponible.`,
    ctaTitle: '¿No aparece tu tipo de negocio?',
    ctaText: 'Cuéntanos a qué te dedicas y te mostramos cómo se vería tu negocio en línea.',
    ctaButton: 'Pedir mi demo',
    ctaMessage: 'Hola, me gustaría ver una demo para mi tipo de negocio.',
    items: {
      'taller-mecanico': {
        niche: 'Talleres y automoción',
        title: 'Taller Mecánico',
        description:
          'Servicios con precios claros, citas por WhatsApp, opiniones de clientes y ubicación. Todo para que te elijan antes de abrir el capó.',
        features: ['Servicios y precios claros', 'Citas por WhatsApp', 'Opiniones de clientes'],
      },
      barberia: {
        niche: 'Belleza y cuidado personal',
        title: 'Barbería',
        description:
          'Reserva en segundos: el cliente elige servicio, barbero, día y hora, y recibe su confirmación al instante.',
        features: ['Reserva de cita en línea', 'Cortes y precios claros', 'Galería de estilos'],
      },
      'salon-belleza': {
        niche: 'Belleza y cuidado personal',
        title: 'Salón de Belleza',
        description:
          'Uñas, cejas, pestañas y cabello en un solo lugar: servicios con precios claros y cita agendada por WhatsApp, sin esperas.',
        features: ['Servicios y precios claros', 'Cita por WhatsApp', 'Atención en español'],
      },
      jardineria: {
        niche: 'Jardinería y paisajismo',
        title: 'Jardinería y Mantenimiento de Patios',
        description:
          'Muestra tus servicios con el antes y después de tus trabajos y recibe pedidos de estimado gratis por WhatsApp.',
        features: ['Antes y después de tus trabajos', 'Planes de mantenimiento', 'Estimados por WhatsApp'],
      },
      'auto-detailing': {
        niche: 'Lavado y detailing de autos',
        title: 'Lavado y Detailing de Autos',
        description:
          'Paquetes de lavado con precios de referencia, galería de resultados y contacto rápido por WhatsApp o teléfono.',
        features: ['Paquetes con precios', 'Galería de resultados', 'Precio por WhatsApp'],
      },
      'remodelacion-casas': {
        niche: 'Remodelaciones y contratistas',
        title: 'Remodelación de Casas',
        description:
          'Cocinas, baños y pisos con proyectos terminados, un proceso explicado paso a paso y cotización gratis por WhatsApp.',
        features: ['Proyectos con antes y después', 'Proceso paso a paso', 'Cotización gratis por WhatsApp'],
      },
      'hvac-aerogrid': {
        niche: 'HVAC y aire acondicionado',
        title: 'AeroGrid Climate',
        description:
          'Demo bilingüe mobile-first con Simulador de Confort (84°F → 72°F, diagnóstico $89–$149), 4 servicios, comparativas antes/después, plan opcional ($49–$99/mes) y cotizador de 4 campos.',
        features: ['Bilingüe ES/EN', 'Simulador de confort', 'Plan opcional ($49–$99/mes)', 'Cobertura en Tampa Bay'],
      },
    },
  },
  en: {
    eyebrow: 'Available demos',
    titleA: 'See what your business would look like',
    titleB: 'online',
    lead: 'Ready-to-explore demos. Pick the one closest to your industry and we adapt it to your brand: colors, logo, products and copy.',
    preview: 'Preview',
    previewAlt: (title: string) => `Preview of the ${title} demo`,
    open: 'Open demo',
    request: 'Request demo',
    quoteMessage: (title: string) =>
      `Hi, I saw the "${title}" demo on your site and I am interested in a website like that for my business.`,
    requestMessage: (title: string) => `Hi, I would like to see the "${title}" demo you have available.`,
    ctaTitle: "Don't see your type of business?",
    ctaText: "Tell us what you do and we'll show you how your business would look online.",
    ctaButton: 'Request my demo',
    ctaMessage: "Hi, I'd like to see a demo for my type of business.",
    items: {
      'taller-mecanico': {
        niche: 'Auto shops',
        title: 'Auto Repair Shop',
        description:
          'Services with clear prices, appointments via WhatsApp, customer reviews and location. Everything so they pick you before popping the hood.',
        features: ['Services with clear prices', 'Appointments via WhatsApp', 'Customer reviews'],
      },
      barberia: {
        niche: 'Beauty & personal care',
        title: 'Barbershop',
        description:
          'Booking in seconds: the client picks a service, barber, day and time, and gets an instant confirmation.',
        features: ['Online appointment booking', 'Clear cuts and prices', 'Style gallery'],
      },
      'salon-belleza': {
        niche: 'Beauty & personal care',
        title: 'Beauty Salon',
        description:
          'Nails, brows, lashes and hair in one place: services with clear prices and appointments booked via WhatsApp, no waiting.',
        features: ['Services with clear prices', 'Appointments via WhatsApp', 'Service in Spanish'],
      },
      jardineria: {
        niche: 'Landscaping',
        title: 'Landscaping & Yard Maintenance',
        description:
          'Show your services with before-and-after photos of your work and receive free estimate requests via WhatsApp.',
        features: ['Before and after of your work', 'Maintenance plans', 'Estimates via WhatsApp'],
      },
      'auto-detailing': {
        niche: 'Car wash & detailing',
        title: 'Car Wash & Detailing',
        description:
          'Wash packages with reference prices, a gallery of results and quick contact via WhatsApp or phone.',
        features: ['Priced packages', 'Results gallery', 'Price via WhatsApp'],
      },
      'remodelacion-casas': {
        niche: 'Remodeling & contractors',
        title: 'Home Remodeling',
        description:
          'Kitchens, bathrooms and floors with finished projects, a step-by-step process and a free quote via WhatsApp.',
        features: ['Projects with before and after', 'Step-by-step process', 'Free quote via WhatsApp'],
      },
      'hvac-aerogrid': {
        niche: 'HVAC & air conditioning',
        title: 'AeroGrid Climate',
        description:
          'Bilingual mobile-first HVAC demo with Comfort Simulator (84°F → 72°F, $89–$149 diagnostic), 4 core services, before/after sliders, optional care plan ($49–$99/mo), and 4-field quote form.',
        features: ['Bilingual ES/EN', 'Comfort simulator', 'Optional care plan ($49–$99/mo)', 'Tampa Bay coverage'],
      },
    },
  },
}

/** Ids de las demos: cada uno tiene sus textos arriba, en los dos idiomas. */
export type DemoId = keyof typeof demos.es.items
