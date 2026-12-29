/**
 * Textos del inicio: pestaña del navegador, menú, portada, formulario corto
 * y la franja de razones para elegir la agencia. Cada bloque trae `es` e `en`.
 */
export const inicio = {
  es: {
    meta: {
      lang: 'es',
      title: 'Diseño de Páginas Web en Tampa Bay, FL | Verona Digital Studio',
      description:
        'Páginas web, tiendas online y Google Ads para negocios locales de Tampa Bay. Atención en español e inglés. Llama o escribe al 813-593-7504.',
      locale: 'es_US',
      ogTitle: 'Verona Digital Studio — Creación de Sitios Web & Sistemas Digitales',
      ogDescription:
        'Páginas web, tiendas online, catálogos y sistemas digitales para negocios locales y latinos en EE. UU. Escríbenos por WhatsApp al 813-593-7504.',
    },
    common: {
      quote: 'Cotizar',
      backToTop: 'Volver al inicio',
      backHome: 'Volver al inicio',
      legalInfo: 'Información legal',
      otherLegal: 'Otras páginas legales',
      lastUpdated: 'Última actualización:',
      legalContact: (phone: string) => `¿Dudas? Escríbenos por WhatsApp al ${phone}.`,
    },
    nav: {
      label: 'Navegación principal',
      skip: 'Saltar al contenido',
      home: 'Verona Digital Studio — ir al inicio',
      links: {
        servicios: 'Servicios',
        portafolio: 'Portafolio',
        demos: 'Demos',
        proceso: 'Proceso',
        planes: 'Planes',
        paquetes: 'Paquetes',
        contacto: 'Contacto',
      },
      quote: 'Cotizar por WhatsApp',
      call: 'Llamar al 813-593-7504',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      language: 'Idioma',
      switchToEn: 'EN: cambiar a inglés',
      switchToEs: 'ES: cambiar a español',
    },
    hero: {
      badge: 'Agencia digital en español e inglés',
      titleA: 'Páginas web hechas para traerte',
      titleAccent: 'más clientes en Tampa Bay',
      subtitle: 'Verona Digital Studio · Creación de Sitios Web & Sistemas Digitales',
      mobileFirst: 'Sitios 100% mobile-first, hechos para cargar rápido y convertir desde el celular.',
      servicesLabel: 'Servicios principales',
      services: [
        'Webs Informativas',
        'Sitios Empresariales',
        'Catálogos',
        'Tiendas Online',
        'Sistemas de Gestión',
        'Automatizaciones',
      ],
      whatsapp: 'Llámanos o escríbenos por WhatsApp',
      showcase: 'Monitor con un panel de visitas y laptop con una página web de ejemplo',
      callNow: 'Llamar ahora',
      projects: 'Ver Proyectos',
    },
    leadForm: {
      heading1: 'Cuéntanos de tu negocio',
      heading2: 'y continúa por WhatsApp',
      name: 'Nombre',
      business: 'Negocio',
      phone: 'Teléfono',
      service: 'Servicio',
      namePlaceholder: 'Tu nombre',
      businessPlaceholder: 'Tu negocio',
      phonePlaceholder: 'Tu teléfono',
      servicePlaceholder: 'Elige uno',
      notSure: 'Aún no lo tengo claro',
      submit: 'Continuar por WhatsApp',
      privacy: 'Sin compromiso. Se abre WhatsApp con tu mensaje listo para enviar.',
      honeypot: 'No escribas nada en este campo',
      errors: {
        name: 'Escribe tu nombre.',
        business: 'Escribe el nombre de tu negocio.',
        phone: 'Escribe un teléfono válido, ej. 813-555-0100.',
        service: 'Elige el servicio que te interesa.',
      },
    },
    reasons: {
      label: 'Por qué elegir Verona Digital Studio',
      items: [
        {
          title: 'Pensado para el celular',
          description: 'Tus clientes te buscan desde el teléfono. Tu web se ve perfecta ahí.',
        },
        {
          title: 'Listo para Google',
          description: 'Estructura y contenido optimizados para que te encuentren.',
        },
        {
          title: 'Atención en inglés y español',
          description: 'Te atendemos en tu idioma de principio a fin, sin tecnicismos.',
        },
        {
          title: 'Negocios locales y latinos',
          description: 'Hecho para empresas de Tampa Bay y de toda la comunidad latina en EE. UU.',
        },
      ],
    },
  },
  en: {
    meta: {
      lang: 'en',
      title: 'Website Design in Tampa Bay, FL | Verona Digital Studio',
      description:
        'Websites, online stores and Google Ads for local Tampa Bay businesses. We speak English and Spanish. Call or text 813-593-7504.',
      locale: 'en_US',
      ogTitle: 'Verona Digital Studio — Website Design & Digital Systems',
      ogDescription:
        'Websites, online stores, catalogs and digital systems for local and Latino businesses in the U.S. Text us on WhatsApp at 813-593-7504.',
    },
    common: {
      quote: 'Get a quote',
      backToTop: 'Back to top',
      backHome: 'Back to home',
      legalInfo: 'Legal information',
      otherLegal: 'Other legal pages',
      lastUpdated: 'Last updated:',
      legalContact: (phone: string) => `Questions? Text us on WhatsApp at ${phone}.`,
    },
    nav: {
      label: 'Main navigation',
      skip: 'Skip to content',
      home: 'Verona Digital Studio — go to the home page',
      links: {
        servicios: 'Services',
        portafolio: 'Portfolio',
        demos: 'Demos',
        proceso: 'Process',
        planes: 'Plans',
        paquetes: 'Packages',
        contacto: 'Contact',
      },
      quote: 'Get a quote on WhatsApp',
      call: 'Call 813-593-7504',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Language',
      switchToEn: 'EN: switch to English',
      switchToEs: 'ES: switch to Spanish',
    },
    hero: {
      badge: 'Digital agency in English and Spanish',
      titleA: 'Websites designed to bring more customers',
      titleAccent: 'to your Tampa Bay business',
      subtitle: 'Verona Digital Studio · Website Design & Digital Systems',
      mobileFirst: '100% mobile-first sites, built to load fast and convert on phones.',
      servicesLabel: 'Main services',
      services: [
        'Informational Websites',
        'Business Websites',
        'Digital Catalogs',
        'Online Stores',
        'Management Systems',
        'Automations',
      ],
      whatsapp: 'Call or text us on WhatsApp',
      showcase: 'Monitor with a visits dashboard and laptop with a sample website',
      callNow: 'Call now',
      projects: 'View Projects',
    },
    leadForm: {
      heading1: 'Tell us about your business',
      heading2: 'and continue on WhatsApp',
      name: 'Name',
      business: 'Business',
      phone: 'Phone',
      service: 'Service',
      namePlaceholder: 'Your name',
      businessPlaceholder: 'Your business',
      phonePlaceholder: 'Your phone',
      servicePlaceholder: 'Choose one',
      notSure: 'Not sure yet',
      submit: 'Continue on WhatsApp',
      privacy: 'No obligation. WhatsApp opens with your message ready to send.',
      honeypot: 'Do not type anything in this field',
      errors: {
        name: 'Enter your name.',
        business: 'Enter your business name.',
        phone: 'Enter a valid phone, e.g. 813-555-0100.',
        service: 'Choose the service you are interested in.',
      },
    },
    reasons: {
      label: 'Why choose Verona Digital Studio',
      items: [
        {
          title: 'Built for mobile',
          description: 'Your customers search for you on their phone. Your site looks perfect there.',
        },
        {
          title: 'Ready for Google',
          description: 'Structure and content optimized so customers can find you.',
        },
        {
          title: 'Support in English & Spanish',
          description: 'We work with you in your preferred language from start to finish, no jargon.',
        },
        {
          title: 'Local and Latino businesses',
          description: 'Made for businesses in Tampa Bay and the Latino community across the U.S.',
        },
      ],
    },
  },
}

/** Ids de las secciones del menú. */
export type NavId = keyof typeof inicio.es.nav.links
