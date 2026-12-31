/** Textos de Preguntas frecuentes, Contacto (con su formulario), el pie y el mensaje general de WhatsApp. */
export const faqContacto = {
  es: {
    faq: {
      eyebrow: 'Preguntas frecuentes',
      titleA: 'Respuestas',
      titleB: 'claras',
      titleC: 'antes de empezar',
      lead: 'Lo que más nos preguntan los negocios locales. Si falta la tuya, escríbenos por WhatsApp.',
      items: {
        'precio-inicial': {
          question: '¿Qué incluye el precio inicial y qué pasa con el hosting y el dominio?',
          answer:
            'El precio inicial cubre el diseño y la publicación de tu sitio. El dominio va siempre a tu nombre. Antes de empezar te entregamos una propuesta donde queda escrito qué está incluido y qué se paga aparte (por ejemplo, el hosting), para que no haya sorpresas.',
        },
        'como-se-paga': {
          question: '¿Cómo se paga mi página?',
          answer:
            'Pagas la mitad para empezar y la otra mitad cuando la apruebas, antes de publicarla. Al completar el pago, el diseño y el código son tuyos.',
        },
        'mejorar-web-actual': {
          question: '¿Puedo mejorar mi web actual sin perder lo que ya gané en Google?',
          answer:
            'Sí. Primero revisamos qué páginas tienes y cómo te encuentran en Google. Al mejorar tu sitio conservamos tus direcciones o redirigimos cada una a su nueva página, para no perder lo que ya habías ganado.',
        },
        'presupuesto-google-ads': {
          question: '¿Cómo funciona el presupuesto de Google Ads?',
          answer:
            'El presupuesto de anuncios ($300–$1,000+ al mes) se paga directamente a Google en ads.google.com y se mantiene separado de nuestros honorarios.',
        },
        'tiempo-de-entrega': {
          question: '¿Cuánto tarda en salir al aire mi página?',
          answer:
            'Depende del tamaño del proyecto. Te damos una fecha exacta en la propuesta visual, antes de empezar, y la respetamos. Si lo necesitas antes, pregunta por la entrega exprés (sujeta a disponibilidad).',
        },
        'soporte-mensual': {
          question: '¿Qué incluye el soporte o mantenimiento mensual y qué se cotiza aparte?',
          answer:
            'Para tu sitio web hay un mantenimiento opcional de $49 a $99 al mes, según el alcance del sitio o la tienda: incluye actualizaciones menores, respaldo/monitoreo básico y soporte continuo, sin contratos obligatorios. El manejo mensual de tus anuncios incluye revisión y mejoras cada semana, bloqueo de clics basura, ajustes de presupuesto y un reporte mensual claro. Los cambios puntuales en tu web o las funciones nuevas se cotizan por separado, siempre con precio antes de empezar.',
        },
        bilingue: {
          question: '¿Ofrecen páginas y formularios bilingües (español/inglés) para Tampa Bay?',
          answer:
            'Sí. Podemos crear tu sitio y sus formularios en español, en inglés o en ambos idiomas, con un selector para que cada cliente elija el suyo.',
        },
      },
    },
    contact: {
      eyebrow: 'Contacto',
      titleA: 'Tu negocio merece estar en Google.',
      titleB: 'Empieza hoy.',
      lead: 'Escríbenos, cuéntanos tu idea y te mostramos una propuesta visual real antes de lanzar. Atendemos negocios locales y latinos en Tampa Bay y en todo EE. UU.',
      whatsapp: 'Escríbenos por WhatsApp',
      call: 'Llamar ahora',
      location: 'Tampa Bay, Florida · Negocios locales y latinos en EE. UU.',
      formTitle: 'Cuéntanos sobre tu proyecto',
      formLead: 'Completa los datos y continúa directo por WhatsApp.',
    },
    contactForm: {
      name: 'Nombre',
      business: 'Negocio',
      phone: 'Teléfono',
      service: 'Servicio',
      messageLabel: 'Mensaje',
      optional: '(opcional)',
      namePlaceholder: 'Tu nombre',
      businessPlaceholder: 'Nombre de tu negocio',
      phonePlaceholder: 'Tu teléfono',
      servicePlaceholder: 'Elige una opción…',
      messagePlaceholder: 'Cuéntanos brevemente qué necesitas…',
      notSure: 'Aún no lo tengo claro',
      selectedAddons: 'Mejoras que te interesan',
      addonsLine: (list: string) => `Mejoras que me interesan: ${list}`,
      errors: {
        name: 'Escribe tu nombre.',
        business: 'Escribe el nombre de tu negocio.',
        phone: 'Escribe un teléfono válido, ej. 813-555-0100.',
        service: 'Elige el servicio que te interesa.',
      },
      submit: 'Enviar por WhatsApp',
      honeypot: 'No escribas nada en este campo',
      readyNote: (phone: string) =>
        `Al enviar se abrirá WhatsApp (${phone}) con tu mensaje ya escrito.`,
      sentNote:
        'Te contactaremos pronto. Se abrió WhatsApp en una pestaña nueva con tu mensaje listo: presiona "Enviar" y te respondemos más rápido.',
      message: {
        intro: (name: string) => `Hola, mi nombre es ${name}.`,
        business: (value: string) => `Negocio: ${value}`,
        phone: (value: string) => `Teléfono: ${value}`,
        service: (value: string) => `Servicio que me interesa: ${value}`,
        note: (value: string) => `Mensaje: ${value}`,
      },
    },
    footer: {
      about:
        'Creación de Sitios Web & Sistemas Digitales. Webs informativas, tiendas online, catálogos, sistemas de gestión y automatizaciones para negocios locales y latinos en EE. UU.',
      navLabel: 'Navegación del pie',
      navigation: 'Navegación',
      services: 'Servicios',
      contact: 'Contacto',
      whatsapp: (phone: string) => `WhatsApp: ${phone}`,
      legalLabel: 'Información legal',
      cookiePreferences: 'Preferencias de cookies',
    },
    messages: {
      default: 'Hola, me interesa información sobre una página web o sistema digital para mi negocio.',
    },
  },
  en: {
    faq: {
      eyebrow: 'FAQ',
      titleA: 'Clear',
      titleB: 'answers',
      titleC: 'before you start',
      lead: 'What local businesses ask us most. If yours is missing, message us on WhatsApp.',
      items: {
        'precio-inicial': {
          question: 'What does the initial price include, and what about hosting and the domain?',
          answer:
            'The initial price covers the design and publication of your website. The domain is always in your name. Before we start, we give you a proposal that states in writing what is included and what is paid separately (for example, hosting), so there are no surprises.',
        },
        'como-se-paga': {
          question: 'How do I pay for my website?',
          answer:
            'You pay half to start and the other half once you approve it, before it goes live. When payment is complete, the design and code are yours.',
        },
        'mejorar-web-actual': {
          question: 'Can you improve my current website without losing my place on Google?',
          answer:
            'Yes. First we review which pages you have and how customers find you on Google. When we improve your site we keep your addresses or redirect each one to its new page, so you do not lose what you had already earned.',
        },
        'presupuesto-google-ads': {
          question: 'How does the Google Ads budget work?',
          answer:
            'The ad budget ($300–$1,000+ per month) is paid directly to Google at ads.google.com and remains separate from our fees.',
        },
        'tiempo-de-entrega': {
          question: 'How long until my website goes live?',
          answer:
            'It depends on the size of the project. We give you an exact date in the visual proposal, before we start, and we stick to it. If you need it sooner, ask about express delivery (subject to availability).',
        },
        'soporte-mensual': {
          question: 'What does monthly support or maintenance include, and what is quoted separately?',
          answer:
            'For your website there is an optional maintenance plan at $49 to $99 per month, depending on site or store scope: it includes minor updates, basic backup/monitoring and ongoing support, with no required contracts. Monthly management of your ads includes review and improvements every week, junk-click blocking, budget adjustments and a clear monthly report. One-off changes to your website or new features are quoted separately, always with a price before we start.',
        },
        bilingue: {
          question: 'Do you offer bilingual pages and forms (Spanish/English) for Tampa Bay?',
          answer:
            'Yes. We can build your site and its forms in Spanish, in English or in both languages, with a selector so each customer picks theirs.',
        },
      },
    },
    contact: {
      eyebrow: 'Contact',
      titleA: 'Your business deserves to be on Google.',
      titleB: 'Start today.',
      lead: 'Message us, tell us your idea and we will show you a real visual proposal before launch. We serve local and Latino businesses in Tampa Bay and across the U.S.',
      whatsapp: 'Text us on WhatsApp',
      call: 'Call now',
      location: 'Tampa Bay, Florida · Local and Latino businesses across the U.S.',
      formTitle: 'Tell us about your project',
      formLead: 'Fill in your details and continue straight to WhatsApp.',
    },
    contactForm: {
      name: 'Name',
      business: 'Business',
      phone: 'Phone',
      service: 'Service',
      messageLabel: 'Message',
      optional: '(optional)',
      namePlaceholder: 'Your name',
      businessPlaceholder: 'Your business name',
      phonePlaceholder: 'Your phone',
      servicePlaceholder: 'Choose an option…',
      messagePlaceholder: 'Tell us briefly what you need…',
      notSure: 'Not sure yet',
      selectedAddons: 'Upgrades you are interested in',
      addonsLine: (list: string) => `Upgrades I am interested in: ${list}`,
      errors: {
        name: 'Enter your name.',
        business: 'Enter your business name.',
        phone: 'Enter a valid phone, e.g. 813-555-0100.',
        service: 'Choose the service you are interested in.',
      },
      submit: 'Send via WhatsApp',
      honeypot: 'Do not type anything in this field',
      readyNote: (phone: string) => `When you send, WhatsApp (${phone}) will open with your message already written.`,
      sentNote: "We'll be in touch soon. WhatsApp opened in a new tab with your message ready: press \"Send\" for a faster reply.",
      message: {
        intro: (name: string) => `Hi, my name is ${name}.`,
        business: (value: string) => `Business: ${value}`,
        phone: (value: string) => `Phone: ${value}`,
        service: (value: string) => `Service I am interested in: ${value}`,
        note: (value: string) => `Message: ${value}`,
      },
    },
    footer: {
      about:
        'Website Design & Digital Systems. Informational websites, online stores, catalogs, management systems and automations for local and Latino businesses across the U.S.',
      navLabel: 'Footer navigation',
      navigation: 'Navigation',
      services: 'Services',
      contact: 'Contact',
      whatsapp: (phone: string) => `WhatsApp: ${phone}`,
      legalLabel: 'Legal information',
      cookiePreferences: 'Cookie preferences',
    },
    messages: {
      default: "Hi, I'm interested in information about a website or digital system for my business.",
    },
  },
}

/** Ids de las preguntas frecuentes (sus textos están arriba). */
export type FaqId = keyof typeof faqContacto.es.faq.items
