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
    webHero: {
      titleA: 'Websites for your business,',
      titleB: (price: string) => `from ${price}`,
      pricesLabel: 'Packages and prices',
    },
  },
}
