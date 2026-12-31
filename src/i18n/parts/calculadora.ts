/** Google Ads: calculadora de cuántos clientes cubren los anuncios. */
export const calculadora = {
  es: {
    title: '¿Cuántos clientes necesitas para que tus anuncios se paguen solos?',
    client: 'Lo que te deja un cliente',
    clientHint: 'Después de tus gastos',
    google: 'Presupuesto para Google',
    management: 'Manejo mensual',
    perMonth: 'al mes',
    clients: (n: number): string => (n === 1 ? 'cliente al mes' : 'clientes al mes'),
    moreThan: 'Más de',
    covers: (total: string) => `para cubrir ${total}`,
    empty: 'Escribe cuánto te deja un cliente y te sale la cuenta.',
    low: 'Con esa ganancia por cliente, los anuncios salen caros. Hablemos antes de que gastes.',
    pay: 'Lo que pagas: Google + manejo',
    earn: (each: string) => `Lo que te dejan: ${each} cada cliente`,
    disclaimer: 'Es una cuenta con tus números, no una promesa de resultados.',
    setup: 'El presupuesto se paga directo a Google. El Setup Inicial, de $200 a $400, se paga una vez y no está en la cuenta.',
    cta: 'Hablar de mis números',
    message: (client: string, google: string, management: string, clients: string) =>
      `Hola, hice la cuenta en su página de Google Ads. Un cliente me deja ${client} y pondría ${google} al mes en Google, más ${management} de manejo. Me salen ${clients}. ¿Me ayudan a empezar?`,
    messageEmpty: (google: string, management: string) =>
      `Hola, vi su página de Google Ads. Pondría ${google} al mes en Google, más ${management} de manejo. ¿Me ayudan a sacar la cuenta para mi negocio?`,
  },
  en: {
    title: 'How many customers do you need for your ads to pay for themselves?',
    client: 'What you make per customer',
    clientHint: 'After your costs',
    google: 'Budget for Google',
    management: 'Monthly management',
    perMonth: 'a month',
    clients: (n: number): string => (n === 1 ? 'customer a month' : 'customers a month'),
    moreThan: 'More than',
    covers: (total: string) => `to cover ${total}`,
    empty: "Enter what you make per customer and we'll do the math.",
    low: "At that profit per customer, ads get expensive. Let's talk before you spend.",
    pay: 'What you pay: Google + management',
    earn: (each: string) => `What you make: ${each} per customer`,
    disclaimer: "This is math with your numbers, not a promise of results.",
    setup: 'The ad budget is paid directly to Google. The one-time Initial Setup, $200 to $400, is not included.',
    cta: 'Talk about my numbers',
    message: (client: string, google: string, management: string, clients: string) =>
      `Hi, I did the math on your Google Ads page. I make ${client} per customer and would put ${google} a month into Google, plus ${management} for management. That comes to ${clients}. Can you help me get started?`,
    messageEmpty: (google: string, management: string) =>
      `Hi, I saw your Google Ads page. I would put ${google} a month into Google, plus ${management} for management. Can you help me do the math for my business?`,
  },
}
