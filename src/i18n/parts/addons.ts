/**
 * Textos de la tabla de Add-ons: extras opcionales que se suman a cualquier paquete.
 * El precio (cuando lo hay) va en src/data/addons.ts, porque es igual en los dos idiomas.
 * Las cinco primeras son las del pedido más reciente; el resto venían de antes.
 * La última es el mantenimiento opcional: es un servicio mensual, no un extra puntual.
 */
export const addons = {
  es: {
    eyebrow: 'Mejoras puntuales',
    titleA: 'Suma lo que tu negocio necesita,',
    titleB: 'cuando lo necesite',
    lead: '¿Ya tienes página o solo quieres algo específico? Marca las que te interesen: aparecen en el formulario de contacto para que tu cotización las incluya.',
    colName: 'Mejora',
    colScope: 'Qué incluye',
    add: 'Agregar',
    added: 'Agregado',
    quoteOnWa: 'Cotizar esta mejora por WhatsApp',
    selectedLead: 'Para tu cotización:',
    selectedNone: 'Todavía no has marcado ninguna mejora.',
    toForm: 'Pídelas en tu cotización',
    clear: 'Quitar todas',
    perMonth: '/ mes',
    items: {
      'entrega-expres': {
        title: 'Entrega prioritaria',
        scope: 'Tu proyecto pasa al frente del calendario, con una fecha de entrega más corta. Sujeto a disponibilidad.',
        message: 'Hola, me interesa la entrega prioritaria para mi proyecto.',
      },
      'soporte-bilingue': {
        title: 'Soporte bilingüe (español / inglés)',
        scope: 'Tu sitio y tu atención al cliente en los dos idiomas, para llegar a más gente en Tampa Bay.',
        message: 'Hola, me interesa el soporte bilingüe (español e inglés).',
      },
      'reservas-online': {
        title: 'Reservas en línea con calendario',
        scope: 'Tus clientes eligen día y hora solos, y reciben su confirmación automática.',
        message: 'Hola, me interesa el sistema de reservas en línea con calendario.',
      },
      'pagos-stripe': {
        title: 'Pagos en línea (Stripe)',
        scope: 'Cobra con tarjeta desde tu sitio o tus enlaces de pago, de forma segura.',
        message: 'Hola, me interesa la integración de pagos en línea con Stripe.',
      },
      'formularios-cotizacion': {
        title: 'Formularios de cotización',
        scope: 'Formularios que se adaptan a lo que responde el cliente y te llegan listos para contestar.',
        message: 'Hola, me interesa un formulario dinámico de cotización.',
      },
      accesibilidad: {
        title: 'Auditoría y ajustes de accesibilidad',
        scope:
          'Revisamos tu sitio con los estándares WCAG 2.1 AA (base de la ADA) y corregimos lo necesario para que cualquier persona pueda usarlo.',
        message: 'Hola, me interesa la auditoría y los ajustes de accesibilidad de mi sitio.',
      },
      cookies: {
        title: 'Banner de cookies y política de privacidad',
        scope: 'Aviso de cookies con consentimiento real y una política de privacidad redactada para tu negocio.',
        message: 'Hola, me interesa el banner de cookies y la política de privacidad.',
      },
      'google-business': {
        title: 'Optimización de Google Business Profile',
        scope: 'Tu perfil de Google completo y bien cuidado para que te encuentren en Tampa Bay.',
        message: 'Hola, me interesa la optimización de mi perfil de Google Business.',
      },
      landing: {
        title: 'Página adicional o landing de campaña',
        scope: 'Una página enfocada en una oferta o campaña, lista para recibir las visitas de tus anuncios.',
        message: 'Hola, me interesa una página adicional o landing para mi campaña.',
      },
      'whatsapp-sms': {
        title: 'Automatización de WhatsApp / SMS',
        scope:
          'Mensajes automáticos de avisos, citas y recordatorios. Requiere el registro 10DLC y el consentimiento de tus clientes.',
        message: 'Hola, me interesa la automatización de WhatsApp o SMS para mi negocio.',
      },
      'mantenimiento-opcional': {
        title: 'Mantenimiento opcional',
        scope:
          'Incluye actualizaciones menores, respaldo/monitoreo básico y soporte continuo. El precio depende del alcance del sitio o la tienda. Sin contratos obligatorios: puedes contratarlo o cancelarlo cuando quieras.',
        message: 'Hola, me interesa el mantenimiento opcional (de $49 a $99 al mes) para mi sitio.',
      },
    },
  },
  en: {
    eyebrow: 'À-la-carte upgrades',
    titleA: 'Add what your business needs,',
    titleB: 'when you need it',
    lead: 'Already have a website or just need something specific? Select the ones you want: they appear in the contact form so your quote includes them.',
    colName: 'Upgrade',
    colScope: 'What it includes',
    add: 'Add',
    added: 'Added',
    quoteOnWa: 'Get a quote for this upgrade on WhatsApp',
    selectedLead: 'For your quote:',
    selectedNone: 'You have not selected any upgrades yet.',
    toForm: 'Ask for them in your quote',
    clear: 'Remove all',
    perMonth: '/ mo',
    items: {
      'entrega-expres': {
        title: 'Expedited delivery',
        scope: 'Your project moves to the front of the schedule, with a shorter delivery date. Subject to availability.',
        message: "Hi, I'm interested in expedited delivery for my project.",
      },
      'soporte-bilingue': {
        title: 'Bilingual support (Spanish / English)',
        scope: 'Your website and customer service in both languages, to reach more people in Tampa Bay.',
        message: "Hi, I'm interested in bilingual support (Spanish and English).",
      },
      'reservas-online': {
        title: 'Online booking with calendar',
        scope: 'Your clients pick a day and time on their own and get an automatic confirmation.',
        message: "Hi, I'm interested in the online booking system with calendar.",
      },
      'pagos-stripe': {
        title: 'Online payments (Stripe)',
        scope: 'Take card payments from your website or your payment links, securely.',
        message: "Hi, I'm interested in online payments with Stripe.",
      },
      'formularios-cotizacion': {
        title: 'Quote forms',
        scope: 'Forms that adapt to what the client answers and reach you ready to reply.',
        message: "Hi, I'm interested in a dynamic quote form.",
      },
      accesibilidad: {
        title: 'Accessibility audit and fixes',
        scope:
          'We review your site against WCAG 2.1 AA (the ADA baseline) and fix what is needed so anyone can use it.',
        message: "Hi, I'm interested in an accessibility audit and fixes for my website.",
      },
      cookies: {
        title: 'Cookie banner and privacy policy',
        scope: 'A cookie notice with real consent and a privacy policy written for your business.',
        message: "Hi, I'm interested in the cookie banner and privacy policy.",
      },
      'google-business': {
        title: 'Google Business Profile optimization',
        scope: 'Your Google profile complete and well maintained so Tampa Bay can find you.',
        message: "Hi, I'm interested in optimizing my Google Business Profile.",
      },
      landing: {
        title: 'Extra page or campaign landing page',
        scope: 'A page focused on one offer or campaign, ready to receive your ad traffic.',
        message: "Hi, I'm interested in an extra page or landing page for my campaign.",
      },
      'whatsapp-sms': {
        title: 'WhatsApp / SMS automation',
        scope:
          "Automatic notifications, appointments and reminders. Requires 10DLC registration and your customers' consent.",
        message: "Hi, I'm interested in WhatsApp or SMS automation for my business.",
      },
      'mantenimiento-opcional': {
        title: 'Optional maintenance',
        scope:
          'Includes minor updates, basic backup/monitoring and ongoing support. The price depends on site or store scope. No required contracts: you can start or cancel it whenever you want.',
        message: "Hi, I'm interested in optional maintenance ($49 to $99 per month) for my website.",
      },
    },
  },
}

/** Ids de los Add-ons (cada uno tiene sus textos arriba). */
export type AddonId = keyof typeof addons.es.items
