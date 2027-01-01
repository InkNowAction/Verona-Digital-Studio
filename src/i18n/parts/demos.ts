/** Textos de la sección Demos: encabezado, botones y cada demo. */
export const demos = {
  es: {
    eyebrow: 'Demos disponibles',
    titleA: 'Toca una web',
    titleB: 'y pruébala tú mismo',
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
          'Servicios con precios claros, citas por WhatsApp y ubicación. Todo para que te elijan antes de abrir el capó.',
        features: ['Servicios y precios claros', 'Citas por WhatsApp'],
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
      unas: {
        niche: 'Uñas y manicura',
        title: 'Uñas',
        description:
          'La clienta prueba su set sobre una mano, ve el precio y pide su cita. El salón y los precios son de ejemplo.',
        features: ['Probador de uñas', 'Precio al momento', 'Bilingüe ES/EN'],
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
      wraps: {
        niche: 'Wraps y protección de pintura',
        title: 'Wraps',
        description:
          'El cliente prueba colores sobre el auto, ve cómo se instala el vinilo y calcula desde cuánto sale el suyo.',
        features: ['Prueba de colores', 'Cotizador con precios', 'Bilingüe ES/EN'],
      },
      techos: {
        niche: 'Techos y goteras',
        title: 'Techos',
        description:
          'El teléfono sale primero, para quien tiene una gotera. Después, precios de reparación y un comparador de tipos de techo.',
        features: ['Botón de llamar siempre a la vista', 'Precios desde', 'Bilingüe ES/EN'],
      },
      plomeria: {
        niche: 'Plomería y drenajes',
        title: 'Plomería',
        description:
          'Hecha para la emergencia: llamar en un toque, qué hacer mientras llega el plomero y desde cuánto cuesta cada arreglo.',
        features: ['Botón de llamar siempre a la vista', 'Precios desde', 'Bilingüe ES/EN'],
      },
      'remodelacion-casas': {
        niche: 'Remodelaciones y contratistas',
        title: 'Remodelación de Casas',
        description:
          'Cocinas, baños y pisos con proyectos terminados, un proceso explicado paso a paso y cotización gratis por WhatsApp.',
        features: ['Proyectos con antes y después', 'Proceso paso a paso', 'Cotización gratis por WhatsApp'],
      },
      'hvac-alisio': {
        niche: 'HVAC y aire acondicionado',
        title: 'Aire Acondicionado',
        description:
          'El cliente desliza y ve cómo se enfría la sala, revisa si atienden su ZIP y pide cotización, en español o inglés.',
        features: ['Bilingüe ES/EN', 'Antes y después deslizable', 'Proceso en 5 pasos', 'Cobertura en Tampa Bay'],
      },
    },
  },
  en: {
    eyebrow: 'Available demos',
    titleA: 'Tap a website',
    titleB: 'and try it yourself',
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
          'Services with clear prices, appointments via WhatsApp and location. Everything so they pick you before popping the hood.',
        features: ['Services with clear prices', 'Appointments via WhatsApp'],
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
      unas: {
        niche: 'Nails & manicure',
        title: 'Nails',
        description:
          'Clients try their set on a hand, see the price and ask for a booking. The salon and prices are examples.',
        features: ['Nail try-on', 'Instant price', 'Bilingual ES/EN'],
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
      wraps: {
        niche: 'Wraps & paint protection',
        title: 'Wraps',
        description:
          'Customers try colors on the car, see how the vinyl goes on and work out a starting price for theirs.',
        features: ['Color preview', 'Quote with prices', 'Bilingual ES/EN'],
      },
      techos: {
        niche: 'Roofing & leak repair',
        title: 'Roofing',
        description:
          'The phone number comes first, for anyone with a leak. Then repair prices and a way to compare roof types.',
        features: ['Call button always in view', 'Starting prices', 'Bilingual ES/EN'],
      },
      plomeria: {
        niche: 'Plumbing & drains',
        title: 'Plumbing',
        description:
          'Built for emergencies: one-tap calling, what to do until the plumber arrives and starting prices for each repair.',
        features: ['Call button always in view', 'Starting prices', 'Bilingual ES/EN'],
      },
      'remodelacion-casas': {
        niche: 'Remodeling & contractors',
        title: 'Home Remodeling',
        description:
          'Kitchens, bathrooms and floors with finished projects, a step-by-step process and a free quote via WhatsApp.',
        features: ['Projects with before and after', 'Step-by-step process', 'Free quote via WhatsApp'],
      },
      'hvac-alisio': {
        niche: 'HVAC & air conditioning',
        title: 'Air Conditioning',
        description:
          'Visitors slide to watch the room cool down, check if their ZIP is covered and request a quote, in English or Spanish.',
        features: ['Bilingual ES/EN', 'Slide-to-cool before/after', '5-step process', 'Tampa Bay coverage'],
      },
    },
  },
}

/** Ids de las demos: cada uno tiene sus textos arriba, en los dos idiomas. */
export type DemoId = keyof typeof demos.es.items
