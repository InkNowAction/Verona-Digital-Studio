/**
 * Prueba social: métricas de credibilidad y testimonios.
 *
 * ⚠ Importante: aquí solo van datos REALES de tu negocio.
 *  - Las métricas están con "value" vacío a propósito: la fila no se muestra hasta que
 *    escribas la cifra en cada una (por ejemplo '40+', '2 h', '100%').
 *  - Los testimonios están vacíos a propósito: la sección no se muestra hasta que agregues
 *    opiniones reales de clientes, con su nombre, negocio y ciudad.
 */
export const pruebaSocial = {
  es: {
    metrics: {
      items: [
        { value: '', label: 'Proyectos entregados' },
        { value: '', label: 'Tiempo promedio de respuesta' },
        { value: '', label: 'Clientes satisfechos' },
      ],
    },
    testimonials: {
      eyebrow: 'Testimonios',
      titleA: 'Lo que dicen',
      titleB: 'nuestros clientes',
      lead: 'Negocios reales que ya atienden, reservan y venden mejor.',
      items: [] as { quote: string; name: string; business: string; city: string }[],
    },
  },
  en: {
    metrics: {
      items: [
        { value: '', label: 'Projects delivered' },
        { value: '', label: 'Average response time' },
        { value: '', label: 'Satisfied clients' },
      ],
    },
    testimonials: {
      eyebrow: 'Testimonials',
      titleA: 'What our clients',
      titleB: 'are saying',
      lead: 'Real businesses that already serve, book and sell better.',
      items: [] as { quote: string; name: string; business: string; city: string }[],
    },
  },
}
