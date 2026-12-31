/** Portada: la vista de ejemplo de la web del visitante. */
export const enganche = {
  es: {
    titleA: 'Mira cómo se vería',
    titleB: 'la web de tu negocio',
    titleC: 'en Tampa Bay',
    lead: (price: string) => `Escribe el nombre y elige tu oficio. Páginas desde ${price}.`,
    nameLabel: 'Nombre de tu negocio',
    namePlaceholder: 'Ej.: Los Primos',
    tradeLabel: 'Tu oficio',
    cta: 'Quiero esta web',
    /** Enlace a la demo del oficio elegido, en la página de Demos. */
    demo: (trade: string) => `Abrir una demo de ${trade}`,
    example: 'Vista de ejemplo',
    alt: (name: string, trade: string) => `Vista de ejemplo de una web de ${trade} para ${name}`,
    message: (name: string, trade: string) =>
      name
        ? `Hola, mi negocio es "${name}" (${trade}). Vi el ejemplo en su página y quiero una web así.`
        : `Hola, tengo un negocio de ${trade}. Vi el ejemplo en su página y quiero una web así.`,
    trades: {
      barberia: {
        name: 'Barbería',
        sample: 'Tu Barbería',
        tagline: 'Reserva y ven directo a la silla.',
        button: 'Reservar cita',
        servicesTitle: 'Horas de hoy',
        services: ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'],
      },
      techos: {
        name: 'Techos',
        sample: 'Tus Techos',
        tagline: 'Reparación y techos nuevos para tu casa.',
        button: 'Pedir cotización',
        servicesTitle: 'Qué hacemos',
        services: ['Goteras', 'Reparación', 'Techo nuevo'],
      },
      plomeria: {
        name: 'Plomería',
        sample: 'Tu Plomería',
        tagline: '¿Hay una fuga? Cuéntanos qué pasa.',
        button: 'Pedir ayuda',
        servicesTitle: 'En qué ayudamos',
        services: ['Fugas', 'Drenajes', 'Calentadores'],
      },
    },
  },
  en: {
    titleA: 'See how your business',
    titleB: 'website could look',
    titleC: 'in Tampa Bay',
    lead: (price: string) => `Type the name and pick your trade. Websites from ${price}.`,
    nameLabel: 'Your business name',
    namePlaceholder: 'E.g. Cousins & Co.',
    tradeLabel: 'Your trade',
    cta: 'I want this website',
    demo: (trade: string) => `Open a ${trade} demo`,
    example: 'Example preview',
    alt: (name: string, trade: string) => `Example preview of a ${trade} website for ${name}`,
    message: (name: string, trade: string) =>
      name
        ? `Hi, my business is "${name}" (${trade}). I saw the example on your site and I want a website like that.`
        : `Hi, I have a ${trade} business. I saw the example on your site and I want a website like that.`,
    trades: {
      barberia: {
        name: 'Barbershop',
        sample: 'Your Barbershop',
        tagline: 'Book it and go straight to the chair.',
        button: 'Book a cut',
        servicesTitle: 'Times today',
        services: ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'],
      },
      techos: {
        name: 'Roofing',
        sample: 'Your Roofing',
        tagline: 'Repairs and new roofs for your home.',
        button: 'Get a quote',
        servicesTitle: 'What we do',
        services: ['Leaks', 'Repairs', 'New roof'],
      },
      plomeria: {
        name: 'Plumbing',
        sample: 'Your Plumbing',
        tagline: 'Got a leak? Tell us what happened.',
        button: 'Get help',
        servicesTitle: 'How we help',
        services: ['Leaks', 'Drains', 'Heaters'],
      },
    },
  },
}

export type TradeId = keyof typeof enganche.es.trades
