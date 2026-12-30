/**
 * Páginas legales: Declaración de Accesibilidad y Términos de SMS.
 * ⚠ Los textos son un borrador: revísalos con un profesional antes de publicarlo
 * (las operadoras exigen avisos concretos para los mensajes SMS).
 */
const UPDATED = { es: '19 de diciembre de 2026', en: 'December 19, 2026' }
const UPDATED_ACCESIBILIDAD = { es: '30 de diciembre de 2026', en: 'December 30, 2026' }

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
            'El logo del menú se anima una sola vez y la ilustración del inicio tiene un botón para pausarla.',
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
        'Cómo funcionan los mensajes por SMS y WhatsApp de Verona Digital Studio: solo con tu permiso, sin vender tus datos y con STOP para cancelar en cualquier momento.',
      updated: UPDATED.es,
      intro:
        'Estos términos aplican cuando recibes mensajes nuestros por SMS o WhatsApp, por ejemplo confirmaciones o recordatorios de citas.',
      sections: [
        {
          heading: 'Qué mensajes enviamos',
          paragraphs: [
            'Solo mensajes relacionados con lo que pediste: respuestas a tu solicitud, confirmaciones, recordatorios de citas y avisos de tu proyecto.',
          ],
        },
        {
          heading: 'Solo con tu permiso',
          paragraphs: [
            'Nadie recibe mensajes sin haberlo aceptado antes. Las casillas para dar permiso vienen siempre desmarcadas: tú decides si las marcas.',
          ],
        },
        {
          heading: 'Tus datos no se venden',
          paragraphs: [
            'No vendemos, rentamos ni cedemos a terceros los datos de quienes se inscriben para recibir mensajes en su celular, con fines de marketing. Solo los usamos para enviarte la información que pediste.',
          ],
        },
        {
          heading: 'Cómo detener los mensajes o pedir ayuda',
          list: [
            'STOP: cancela todos los mensajes.',
            'HELP: te devuelve información de contacto.',
            'También puedes escribirnos por WhatsApp al 813-593-7504.',
          ],
        },
        {
          heading: 'Frecuencia y costos',
          paragraphs: [
            'La cantidad de mensajes depende de lo que hayas solicitado. Pueden aplicar cargos por mensajes y datos según tu plan telefónico.',
          ],
        },
        {
          heading: 'Proveedores de mensajería',
          paragraphs: [
            'Para entregar los mensajes usamos empresas de mensajería, que reciben únicamente los datos necesarios para enviarlos y nada más.',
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
            'The menu logo animates only once and the home page illustration has a pause button.',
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
        "How Verona Digital Studio's SMS and WhatsApp messaging works: only with your permission, without selling your data, and with STOP to cancel at any time.",
      updated: UPDATED.en,
      intro:
        'These terms apply when you receive messages from us by SMS or WhatsApp, for example confirmations or appointment reminders.',
      sections: [
        {
          heading: 'What messages we send',
          paragraphs: [
            'Only messages related to what you asked for: replies to your request, confirmations, appointment reminders and updates about your project.',
          ],
        },
        {
          heading: 'Only with your permission',
          paragraphs: [
            'Nobody receives messages without having accepted it first. Opt-in checkboxes always start unchecked: you decide whether to mark them.',
          ],
        },
        {
          heading: 'Your data is not for sale',
          paragraphs: [
            'We do not sell, rent or transfer to third parties the data of people who sign up to receive messages on their phone for marketing purposes. We only use it to send you the information you requested.',
          ],
        },
        {
          heading: 'How to stop the messages or get help',
          list: [
            'STOP: cancels all messages.',
            'HELP: sends you our contact information.',
            'You can also text us on WhatsApp at 813-593-7504.',
          ],
        },
        {
          heading: 'Frequency and costs',
          paragraphs: [
            'The number of messages depends on what you requested. Message and data charges may apply according to your phone plan.',
          ],
        },
        {
          heading: 'Messaging providers',
          paragraphs: [
            'To deliver messages we use messaging companies, which receive only the data needed to send them and nothing more.',
          ],
        },
      ],
    },
  },
}
