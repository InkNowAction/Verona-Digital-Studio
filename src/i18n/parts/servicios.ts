/** Textos de la sección Servicios (las 6 tarjetas) y el mensaje de WhatsApp de cada una. */
export const servicios = {
  es: {
    eyebrow: 'Servicios',
    more: 'Ver qué incluye',
    less: 'Ver menos',
    titleA: 'Todo lo que tu negocio necesita para',
    titleB: 'crecer en línea',
    lead: 'Elige tu punto de partida. Cada solución está pensada para que consigas más clientes, ahorres tiempo y te encuentren en Google.',
    items: {
      'webs-informativas': {
        title: 'Webs Informativas',
        description:
          'Tu negocio presentado en línea de forma clara y profesional: quién eres, qué ofreces y cómo contactarte.',
        benefits: [
          'Apareces en Google cuando te buscan',
          'Botón de contacto directo a tu WhatsApp',
          'Carga rápida en cualquier celular',
        ],
        quoteMessage: 'Hola, me interesa cotizar una página web informativa para mi negocio.',
      },
      'sitios-empresariales': {
        title: 'Sitios Empresariales',
        description:
          'Una web a la altura de tu empresa, con secciones para tus servicios, tu equipo y tus datos de contacto.',
        benefits: [
          'Imagen profesional que genera confianza',
          'Correo y teléfonos siempre visibles',
          'Se adapta a PC, tablet y celular',
        ],
        quoteMessage: 'Hola, me interesa cotizar un sitio web empresarial para mi negocio.',
      },
      'catalogos-digitales': {
        title: 'Catálogos Digitales',
        description:
          'Todos tus productos con fotos, precios y descripciones, ordenados por categorías. Tu cliente explora y te escribe por WhatsApp.',
        benefits: [
          'Productos organizados por categorías',
          'Pedido directo por WhatsApp',
          'Actualizas tus productos cuando quieras',
        ],
        quoteMessage: 'Hola, me interesa cotizar un catálogo digital para mi negocio.',
      },
      'tiendas-online': {
        title: 'Tiendas Online (E-commerce)',
        description:
          'Vende las 24 horas con una tienda completa: carrito de compras, pedidos y panel de administración para gestionarlo todo tú mismo.',
        benefits: [
          'Carrito y compra sencilla',
          'Panel para productos y pedidos',
          'Los pedidos te llegan por WhatsApp',
        ],
        quoteMessage: 'Hola, me interesa cotizar una tienda online (e-commerce) para mi negocio.',
      },
      'sistemas-gestion': {
        title: 'Sistemas de Gestión a Medida',
        description:
          'Un programa hecho para tu negocio: inventario, citas, clientes y reportes. Menos cuadernos y hojas de cálculo, más control.',
        benefits: [
          'Se adapta a cómo trabajas hoy',
          'Reportes siempre al día',
          'Acceso desde cualquier dispositivo',
        ],
        quoteMessage: 'Hola, me interesa cotizar un sistema de gestión a medida para mi negocio.',
      },
      'automatizaciones-whatsapp': {
        title: 'Automatizaciones & WhatsApp',
        description:
          'Conecta tu web con WhatsApp y automatiza respuestas, recordatorios y avisos. Atiende más clientes sin trabajar más horas.',
        benefits: [
          'Respuestas automáticas para tus clientes',
          'Recordatorios de citas y pagos',
          'Integrado con tu web y tus redes',
        ],
        quoteMessage: 'Hola, me interesa cotizar automatizaciones con WhatsApp para mi negocio.',
      },
    },
  },
  en: {
    eyebrow: 'Services',
    more: 'See what it includes',
    less: 'See less',
    titleA: 'Everything your business needs to',
    titleB: 'grow online',
    lead: 'Pick your starting point. Every solution is designed to bring you more customers, save you time and get you found on Google.',
    items: {
      'webs-informativas': {
        title: 'Informational Websites',
        description:
          'Your business presented online in a clear, professional way: who you are, what you offer and how to contact you.',
        benefits: [
          'You show up on Google when customers search',
          'A contact button that goes straight to your WhatsApp',
          'Fast loading on any phone',
        ],
        quoteMessage: "Hi, I'd like a quote for an informational website for my business.",
      },
      'sitios-empresariales': {
        title: 'Business Websites',
        description:
          'A website worthy of your company, with sections for your services, your team and your contact details.',
        benefits: [
          'A professional image that builds trust',
          'Email and phone numbers always visible',
          'Adapts to desktop, tablet and phone',
        ],
        quoteMessage: "Hi, I'd like a quote for a business website for my company.",
      },
      'catalogos-digitales': {
        title: 'Digital Catalogs',
        description:
          'All your products with photos, prices and descriptions, organized by category. Your customers browse and message you on WhatsApp.',
        benefits: [
          'Products organized by category',
          'Orders placed directly via WhatsApp',
          'Update your products whenever you want',
        ],
        quoteMessage: "Hi, I'd like a quote for a digital catalog for my business.",
      },
      'tiendas-online': {
        title: 'Online Stores (E-commerce)',
        description:
          'Sell around the clock with a complete store: shopping cart, orders and an admin panel to manage it all yourself.',
        benefits: [
          'Simple cart and checkout',
          'Panel for products and orders',
          'Orders reach you via WhatsApp',
        ],
        quoteMessage: "Hi, I'd like a quote for an online store (e-commerce) for my business.",
      },
      'sistemas-gestion': {
        title: 'Custom Management Systems',
        description:
          'A system built for your business: inventory, appointments, customers and reports. Fewer notebooks and spreadsheets, more control.',
        benefits: [
          'Adapts to how you work today',
          'Reports that are always up to date',
          'Access from any device',
        ],
        quoteMessage: "Hi, I'd like a quote for a custom management system for my business.",
      },
      'automatizaciones-whatsapp': {
        title: 'Automations & WhatsApp',
        description:
          "Connect your website to WhatsApp and automate replies, reminders and notifications. Serve more customers without working more hours.",
        benefits: [
          'Automatic replies for your customers',
          'Appointment and payment reminders',
          'Integrated with your website and social media',
        ],
        quoteMessage: "Hi, I'd like a quote for WhatsApp automations for my business.",
      },
    },
  },
}

/** Ids de los servicios (cada uno tiene sus textos arriba). */
export type ServiceId = keyof typeof servicios.es.items
