import type { LucideIcon } from 'lucide-react'
import { Bot, Building, Database, Globe, LayoutGrid, ShoppingCart } from 'lucide-react'

export interface Service {
  /** Identificador único, sin espacios. */
  id: string
  title: string
  /** Cómo se nombra el servicio dentro del mensaje "Quiero cotizar…". */
  quoteLabel: string
  /** Descripción breve, enfocada en el beneficio para el cliente. */
  description: string
  /** Tres ventajas concretas que se listan en la tarjeta. */
  benefits: readonly string[]
  icon: LucideIcon
}

/** Los 6 servicios de Verona Digital Studio. */
export const SERVICES: readonly Service[] = [
  {
    id: 'webs-informativas',
    title: 'Webs Informativas',
    quoteLabel: 'una página web informativa',
    description:
      'Tu negocio presentado en línea de forma clara y profesional: quién eres, qué ofreces y cómo contactarte.',
    benefits: [
      'Apareces en Google cuando te buscan',
      'Botón de contacto directo a tu WhatsApp',
      'Carga rápida en cualquier celular',
    ],
    icon: Globe,
  },
  {
    id: 'sitios-empresariales',
    title: 'Sitios Empresariales',
    quoteLabel: 'un sitio web empresarial',
    description:
      'Una web corporativa a la altura de tu empresa, con secciones para tus servicios, tu equipo y tus datos de contacto.',
    benefits: [
      'Imagen profesional que genera confianza',
      'Correo y teléfonos siempre visibles',
      'Se adapta a PC, tablet y celular',
    ],
    icon: Building,
  },
  {
    id: 'catalogos-digitales',
    title: 'Catálogos Digitales',
    quoteLabel: 'un catálogo digital',
    description:
      'Todos tus productos con fotos, precios y descripciones, ordenados por categorías. Tu cliente explora y te escribe por WhatsApp.',
    benefits: [
      'Productos organizados por categorías',
      'Pedido directo por WhatsApp',
      'Actualizas tus productos cuando quieras',
    ],
    icon: LayoutGrid,
  },
  {
    id: 'tiendas-online',
    title: 'Tiendas Online (E-commerce)',
    quoteLabel: 'una tienda online (e-commerce)',
    description:
      'Vende las 24 horas con una tienda completa: carrito de compras, pedidos y panel de administración para gestionarlo todo tú mismo.',
    benefits: [
      'Carrito y compra sencilla',
      'Panel para productos y pedidos',
      'Los pedidos te llegan por WhatsApp',
    ],
    icon: ShoppingCart,
  },
  {
    id: 'sistemas-gestion',
    title: 'Sistemas de Gestión a Medida',
    quoteLabel: 'un sistema de gestión a medida',
    description:
      'Software hecho para tu operación: inventario, citas, clientes y reportes. Menos cuadernos y hojas de cálculo, más control.',
    benefits: [
      'Se adapta a cómo trabajas hoy',
      'Reportes y estadísticas en tiempo real',
      'Acceso desde cualquier dispositivo',
    ],
    icon: Database,
  },
  {
    id: 'automatizaciones-whatsapp',
    title: 'Automatizaciones & WhatsApp',
    quoteLabel: 'automatizaciones con WhatsApp',
    description:
      'Conecta tu web con WhatsApp y automatiza respuestas, recordatorios y avisos. Atiende más clientes sin trabajar más horas.',
    benefits: [
      'Respuestas automáticas para tus clientes',
      'Recordatorios de citas y pagos',
      'Integrado con tu web y tus redes',
    ],
    icon: Bot,
  },
]
