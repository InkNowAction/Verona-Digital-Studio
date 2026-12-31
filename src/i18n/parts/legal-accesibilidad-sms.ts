/**
 * Páginas legales: Declaración de Accesibilidad y Términos de SMS.
 * ⚠ Los textos son un borrador: revísalos con un profesional antes de publicarlo
 * (las operadoras exigen avisos concretos para los mensajes SMS).
 */
const UPDATED = { es: '31 de diciembre de 2026', en: 'December 31, 2026' }
const UPDATED_ACCESIBILIDAD = { es: '31 de diciembre de 2026', en: 'December 31, 2026' }

export const legalAccesibilidadSms = {
  es: {
    accesibilidad: {
      title: 'Declaración de Accesibilidad',
      description:
        'Compromiso de Verona Digital Studio con un sitio web que todas las personas puedan usar: contraste, teclado, lectores de pantalla y celulares.',
      updated: UPDATED_ACCESIBILIDAD.es,
      intro: 'Queremos que cualquier persona pueda usar nuestro sitio con facilidad, sin importar cómo navegue.',
      sections: [
        {
          heading: 'Nuestro compromiso',
          paragraphs: [
            'Trabajamos para que este sitio cumpla las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1, nivel AA.',
          ],
        },
        {
          heading: 'Lo que ya hacemos',
          list: [
            'Contraste alto entre el texto y el fondo.',
            'Navegación completa con el teclado, con un indicador visible de dónde está el foco.',
            'Textos alternativos en las imágenes y etiquetas claras en los formularios.',
            'Mensajes de error que explican qué corregir.',
            'Diseño que se adapta a celulares, tabletas y lectores de pantalla.',
            'Se respeta la preferencia de tu dispositivo de reducir las animaciones.',
            'El logo del menú se anima una sola vez y ninguna animación se repite sin parar.',
          ],
        },
        {
          heading: 'Límites conocidos',
          paragraphs: [
            'Las demos enlazadas desde nuestra página son muestras creadas por nosotros y todavía no las hemos revisado con estas pautas. El sitio de Reyes Fish es de un cliente, que lo administra.',
          ],
        },
        {
          heading: '¿Encontraste un problema?',
          paragraphs: [
            'Si algo te resulta difícil de usar, dínoslo por WhatsApp al 813-593-7504 y lo corregimos.',
          ],
        },
      ],
    },
    sms: {
      title: 'Términos de SMS',
      description:
        'Cómo usa los SMS Verona Digital Studio: a quién escribimos, para qué y cómo responder STOP para no recibir más.',
      updated: UPDATED.es,
      intro:
        'Estos términos explican cuándo te enviamos mensajes de texto (SMS) y cómo pedir que paremos.',
      sections: [
        {
          heading: 'Qué mensajes enviamos',
          paragraphs: [
            'Si nos contactaste: respuestas a tu solicitud, confirmaciones, recordatorios de citas y avisos de tu proyecto.',
            'Si no nos has contactado: mensajes para presentarte nuestros servicios.',
          ],
        },
        {
          heading: 'A quién escribimos',
          paragraphs: [
            'Escribimos a clientes y a personas que nos contactaron. También escribimos a negocios locales para presentarles nuestros servicios, aunque no nos hayan contactado antes.',
          ],
        },
        {
          heading: 'Tus datos no se venden',
          paragraphs: [
            'No vendemos, rentamos ni cedemos tu teléfono a terceros para que te hagan publicidad. Si nos contactaste, lo usamos para responderte y llevar tu proyecto. Si no, para presentarte nuestros servicios.',
          ],
        },
        {
          heading: 'Cómo detener los mensajes o pedir ayuda',
          list: [
            'Responde STOP ("parar") a cualquier SMS y no volveremos a escribirte por SMS.',
            'Para pedir ayuda, responde HELP ("ayuda") y te diremos cómo contactarnos.',
            'También puedes pedirlo por WhatsApp o en una llamada.',
          ],
        },
        {
          heading: 'Frecuencia y costos',
          paragraphs: [
            'No hay una cantidad fija de mensajes. Tu compañía telefónica puede cobrarte los mensajes o los datos, según tu plan.',
          ],
        },
        {
          heading: 'Quién entrega los mensajes',
          paragraphs: [
            'Los SMS pasan por las compañías telefónicas que los entregan. Para eso necesitan tu número y el texto del mensaje.',
          ],
        },
      ],
    },
  },
  en: {
    accesibilidad: {
      title: 'Accessibility Statement',
      description:
        "Verona Digital Studio's commitment to a website everyone can use: contrast, keyboard, screen readers and phones.",
      updated: UPDATED_ACCESIBILIDAD.en,
      intro: 'We want anyone to be able to use our site with ease, no matter how they browse.',
      sections: [
        {
          heading: 'Our commitment',
          paragraphs: [
            'We work to make this site comply with the Web Content Accessibility Guidelines (WCAG) 2.1, level AA.',
          ],
        },
        {
          heading: 'What we already do',
          list: [
            'High contrast between text and background.',
            'Full keyboard navigation, with a visible indicator of where the focus is.',
            'Alternative text on images and clear labels on forms.',
            'Error messages that explain what to fix.',
            'A design that adapts to phones, tablets and screen readers.',
            "Your device's preference to reduce animations is respected.",
            'The menu logo animates only once and no animation repeats endlessly.',
          ],
        },
        {
          heading: 'Known limitations',
          paragraphs: [
            'The demos linked from our page are samples we created, and we have not yet reviewed them against these guidelines. The Reyes Fish site belongs to a client, who manages it.',
          ],
        },
        {
          heading: 'Found a problem?',
          paragraphs: [
            'If anything is hard to use, let us know on WhatsApp at 813-593-7504 and we will fix it.',
          ],
        },
      ],
    },
    sms: {
      title: 'SMS Terms',
      description:
        'How Verona Digital Studio uses SMS: who we text, why, and how to reply STOP to opt out.',
      updated: UPDATED.en,
      intro:
        'These terms explain when we send you text messages (SMS) and how to ask us to stop.',
      sections: [
        {
          heading: 'What messages we send',
          paragraphs: [
            'If you contacted us: replies to your request, confirmations, appointment reminders and updates about your project.',
            'If you have not contacted us: messages to introduce our services.',
          ],
        },
        {
          heading: 'Who we text',
          paragraphs: [
            'We text clients and people who contacted us. We also text local businesses to introduce our services, even if they have not contacted us before.',
          ],
        },
        {
          heading: 'Your data is not for sale',
          paragraphs: [
            'We do not sell, rent or share your phone number with third parties for their advertising. If you contacted us, we use it to reply to you and carry out your project. If not, to introduce our services.',
          ],
        },
        {
          heading: 'How to stop the messages or get help',
          list: [
            'Reply STOP to any SMS and we will not text you again.',
            'To get help, reply HELP and we will tell you how to reach us.',
            'You can also ask us on WhatsApp or on a call.',
          ],
        },
        {
          heading: 'Frequency and costs',
          paragraphs: [
            'There is no set number of messages. Message and data rates may apply, depending on your phone plan.',
          ],
        },
        {
          heading: 'Who delivers the messages',
          paragraphs: [
            'SMS go through the phone companies that deliver them. To do that, they need your number and the text of the message.',
          ],
        },
      ],
    },
  },
}
