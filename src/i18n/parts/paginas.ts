/**
 * Páginas propias (Páginas web, Google Ads y Demos): lo que Google muestra de cada una y los pocos
 * textos nuevos. Lo demás se reutiliza de los otros archivos de esta carpeta.
 */
export const paginas = {
  es: {
    meta: {
      'paginas-web': {
        title: 'Páginas Web para Negocios: Servicios y Precios | Verona Digital Studio',
        description:
          'Páginas web, tiendas online y catálogos para negocios de Tampa Bay, con precios claros. Mira qué incluye cada paquete y cómo se paga. 813-593-7504.',
      },
      'google-ads': {
        title: 'Google Ads para Negocios Locales en Tampa Bay | Verona Digital Studio',
        description:
          'Planes de Google Ads para negocios locales de Tampa Bay: qué incluye cada uno, cuánto cuesta y cómo funciona el presupuesto de anuncios. 813-593-7504.',
      },
      demos: {
        title: 'Demos de Páginas Web por Tipo de Negocio | Verona Digital Studio',
        description:
          'Demos de páginas web para talleres, barberías, salones, detailing, jardinería, remodelación y HVAC. Ábrelas y elige la que se parezca a tu negocio.',
      },
    },
    routes: {
      eyebrow: 'Qué hacemos',
      titleA: 'Tu web y tus anuncios,',
      titleB: 'en un solo lugar',
      web: {
        title: 'Páginas web',
        text: 'Webs informativas, tiendas online, catálogos y sistemas hechos para tu negocio.',
        link: 'Ver servicios y precios',
      },
      ads: {
        title: 'Google Ads',
        text: 'Anuncios para que más gente de tu zona te encuentre, te llame y te escriba.',
        link: 'Ver planes de Google Ads',
      },
    },
    packagesLink: 'Ver qué incluye cada paquete',
    adsHero: {
      lead: 'Tú ya tienes el negocio. Nosotros ayudamos a que más gente de tu zona te encuentre, te llame y te escriba.',
      message: 'Hola, me interesan los anuncios en Google para mi negocio.',
      plansLink: 'Ver planes y precios',
      example: {
        query: 'aire acondicionado cerca de mí',
        sponsored: 'Patrocinado',
        title: 'Tu negocio aquí',
        description: 'Tu servicio, tu zona y tu teléfono, a la vista de quien te necesita.',
        call: 'Llamar',
        site: 'Tu web',
        caption: 'Ejemplo ilustrativo de un anuncio de búsqueda',
        alt: 'Ejemplo de un celular con una búsqueda local y un anuncio de tu negocio con botones para llamar y ver la web',
      },
    },
    adsPlans: {
      titleA: 'Elige',
      titleB: 'cómo empezar',
      lead: 'Prepara tu cuenta una vez, déjanos cuidarla mes a mes o une la web y los anuncios.',
    },
    adsBudget: {
      eyebrow: 'Presupuesto',
      titleA: 'Lo que va a Google y',
      titleB: 'lo que va a nosotros',
      toGoogle: 'Le pagas a Google',
      toVerona: 'Le pagas a Verona, según el plan',
      budget: 'Presupuesto de anuncios',
      budgetNote: 'al mes, directo en ads.google.com',
      budgetPrice: '$300 – $1,000+',
      demosLink: 'Ver demos por negocio',
    },
    demoGroups: {
      autos: { title: 'Autos', text: 'Taller mecánico, detailing y wraps.' },
      belleza: { title: 'Belleza', text: 'Barbería, salón y uñas.' },
      casa: { title: 'Casa y patio', text: 'Techos, plomería, aire acondicionado, remodelación y jardinería.' },
    },
    demosNav: 'Más demos',
    demoPick: {
      question: '¿Qué negocio tienes?',
      other: 'No veo mi negocio',
      names: {
        'taller-mecanico': 'Taller',
        barberia: 'Barbería',
        'salon-belleza': 'Salón',
        unas: 'Uñas',
        techos: 'Techos',
        plomeria: 'Plomería',
        jardineria: 'Jardinería',
        'auto-detailing': 'Detailing',
        wraps: 'Wraps',
        'remodelacion-casas': 'Remodelación',
        'hvac-alisio': 'Aire acondicionado',
      },
    },
    demosRequest: { address: 'Tu dirección web', title: 'Tu negocio aquí' },
    webHero: {
      titleA: 'Páginas web para tu negocio,',
      titleB: (price: string) => `desde ${price}`,
      pricesLabel: 'Paquetes y precios',
    },
  },
  en: {
    meta: {
      'paginas-web': {
        title: 'Business Websites: Services and Pricing | Verona Digital Studio',
        description:
          'Websites, online stores and catalogs for Tampa Bay businesses, with clear prices. See what each package includes and how you pay. 813-593-7504.',
      },
      'google-ads': {
        title: 'Google Ads for Local Businesses in Tampa Bay | Verona Digital Studio',
        description:
          'Google Ads plans for local Tampa Bay businesses: what each one includes, what it costs and how the ad budget works. Call or text 813-593-7504.',
      },
      demos: {
        title: 'Website Demos by Type of Business | Verona Digital Studio',
        description:
          'Website demos for auto shops, barbershops, salons, detailing, landscaping, remodeling and HVAC. Open them and pick the one closest to your business.',
      },
    },
    routes: {
      eyebrow: 'What we do',
      titleA: 'Your website and your ads,',
      titleB: 'in one place',
      web: {
        title: 'Websites',
        text: 'Informational websites, online stores, catalogs and systems made for your business.',
        link: 'See services and prices',
      },
      ads: {
        title: 'Google Ads',
        text: 'Ads that help more people in your area find you, call you and message you.',
        link: 'See Google Ads plans',
      },
    },
    packagesLink: 'See what each package includes',
    adsHero: {
      lead: 'You already have the business. We help more people in your area find you, call you and message you.',
      message: "Hi, I'm interested in Google ads for my business.",
      plansLink: 'See plans and prices',
      example: {
        query: 'air conditioning near me',
        sponsored: 'Sponsored',
        title: 'Your business here',
        description: 'Your service, your area and your phone, in front of people who need you.',
        call: 'Call',
        site: 'Your site',
        caption: 'Illustrative example of a search ad',
        alt: 'Example of a phone with a local search and an ad for your business with buttons to call and open the website',
      },
    },
    adsPlans: {
      titleA: 'Choose',
      titleB: 'how to start',
      lead: 'Set up your account once, let us look after it month to month, or combine the website and the ads.',
    },
    adsBudget: {
      eyebrow: 'Budget',
      titleA: 'What goes to Google and',
      titleB: 'what goes to us',
      toGoogle: 'You pay Google',
      toVerona: 'You pay Verona, depending on the plan',
      budget: 'Ad budget',
      budgetNote: 'per month, directly at ads.google.com',
      budgetPrice: '$300 – $1,000+',
      demosLink: 'See demos by business',
    },
    demoGroups: {
      autos: { title: 'Cars', text: 'Auto repair, detailing and wraps.' },
      belleza: { title: 'Beauty', text: 'Barbershop, salon and nails.' },
      casa: { title: 'Home & yard', text: 'Roofing, plumbing, air conditioning, remodeling and landscaping.' },
    },
    demosNav: 'More demos',
    demoPick: {
      question: 'What business do you have?',
      other: "I don't see my business",
      names: {
        'taller-mecanico': 'Auto shop',
        barberia: 'Barbershop',
        'salon-belleza': 'Salon',
        unas: 'Nails',
        techos: 'Roofing',
        plomeria: 'Plumbing',
        jardineria: 'Landscaping',
        'auto-detailing': 'Detailing',
        wraps: 'Wraps',
        'remodelacion-casas': 'Remodeling',
        'hvac-alisio': 'HVAC',
      },
    },
    demosRequest: { address: 'Your web address', title: 'Your business here' },
    webHero: {
      titleA: 'Websites for your business,',
      titleB: (price: string) => `from ${price}`,
      pricesLabel: 'Packages and prices',
    },
  },
}

/** Grupos de la página de Demos. */
export type DemoGroup = keyof typeof paginas.es.demoGroups
