/**
 * Páginas legales: Política de Privacidad y Política de Cookies.
 * ⚠ Los textos son un borrador: revísalos con un profesional antes de publicarlos.
 * Sus parejas en español e inglés deben tener la misma estructura.
 */
const UPDATED = { es: '31 de diciembre de 2026', en: 'December 31, 2026' }
const UPDATED_COOKIES = { es: '31 de diciembre de 2026', en: 'December 31, 2026' }

export const legalPrivacidadCookies = {
  es: {
    privacidad: {
      title: 'Política de Privacidad',
      description:
        'Qué datos recibe Verona Digital Studio a través de su sitio web y WhatsApp, cómo los usa y cómo puedes pedir que se borren.',
      updated: UPDATED.es,
      intro:
        'Esta política explica de forma simple qué información recibimos cuando nos contactas y qué hacemos con ella.',
      sections: [
        {
          heading: 'Qué datos recibimos',
          paragraphs: ['Los que tú decides darnos cuando te comunicas con nosotros, y algunos datos que se guardan solos al enviar un formulario:'],
          list: [
            'Nombre, nombre de tu negocio, teléfono, servicio de interés y mensaje, cuando los escribes en nuestros formularios.',
            'Fecha, idioma, página, formulario que usaste, servicios adicionales que marcaste y un número de solicitud, para no guardarla dos veces.',
            'Lo que nos cuentas por WhatsApp o por teléfono.',
            'No te pedimos datos bancarios, contraseñas ni números de seguridad social.',
          ],
        },
        {
          heading: 'Cómo usamos tus datos',
          paragraphs: [
            'Usamos tu información para responder tu solicitud, preparar tu propuesta y, si decides trabajar con nosotros, llevar tu proyecto. Tu nombre y tu teléfono no se usan para nada más.',
          ],
        },
        {
          heading: 'No vendemos tus datos',
          paragraphs: [
            'No vendemos, rentamos ni compartimos tu información con otras empresas para que te envíen publicidad.',
          ],
        },
        {
          heading: 'Servicios de terceros',
          paragraphs: ['Algunas funciones de este sitio dependen de otras empresas:'],
          list: [
            'WhatsApp: al tocar uno de nuestros botones de WhatsApp, la conversación pasa a esa aplicación y se rige por su propia política de privacidad.',
            'Google Workspace: lo que envías en nuestros formularios se guarda en una hoja de cálculo privada de nuestra cuenta de Google y nos llega por correo (Gmail).',
            'Google: si aceptas las cookies de medición, Google puede registrar tu visita y acciones como tocar los botones de llamar o WhatsApp y enviar un formulario (con el servicio elegido y el número de solicitud, sin tu nombre ni tu teléfono), para ayudarnos a saber qué anuncios traen clientes. Si no las aceptas, no se carga la medición ni la publicidad de Google.',
            'Alojamiento: la empresa donde está publicado este sitio registra datos técnicos (como tu dirección IP) para poder mostrar la página.',
          ],
        },
        {
          heading: 'Tus derechos',
          paragraphs: [
            'Puedes pedirnos ver, corregir o borrar los datos que tengamos de ti, en cualquier momento y sin costo. Escríbenos por WhatsApp al 813-593-7504.',
          ],
        },
        {
          heading: 'Cuánto tiempo los guardamos',
          paragraphs: [
            'Cuando envías un formulario, tus datos se guardan en una hoja de cálculo privada de nuestra cuenta de Google y nos llegan por correo, para poder responderte aunque no envíes el mensaje de WhatsApp. Los conservamos mientras sirvan para atender tu solicitud o tu proyecto, y los borramos cuando nos lo pidas. Los mensajes de WhatsApp quedan en tu teléfono y en el nuestro.',
          ],
        },
        {
          heading: 'Cambios a esta política',
          paragraphs: [
            'Si esta política cambia, publicaremos la nueva versión en esta misma página con la fecha actualizada.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Política de Cookies',
      description:
        'Qué almacenamiento usa el sitio de Verona Digital Studio, qué cookies de terceros puede cargar solo con tu permiso y cómo cambiar tu decisión.',
      updated: UPDATED_COOKIES.es,
      intro: 'Te explicamos qué guarda este sitio en tu navegador y cómo decides tú qué se puede usar.',
      sections: [
        {
          heading: 'Qué son las cookies y el almacenamiento local',
          paragraphs: [
            'Son pequeños archivos de texto que los sitios web guardan en tu navegador para recordar cosas, por ejemplo una preferencia. El "almacenamiento local" cumple la misma función.',
          ],
        },
        {
          heading: 'Lo que usa este sitio por defecto',
          paragraphs: ['Solo lo necesario para recordar tus preferencias y no repetir una solicitud:'],
          list: [
            'Preferencias de cookies (vds_consent): guarda si aceptaste o rechazaste la medición y la publicidad. No contiene datos personales.',
            'Idioma (vds_lang): recuerda en qué idioma prefieres ver el sitio. No contiene datos personales.',
            'Número de solicitud (vds_conversion): solo si envías un formulario. Evita contar dos veces la misma solicitud y se borra al cerrar la pestaña. No contiene tu nombre ni tu teléfono.',
          ],
        },
        {
          heading: 'Cookies de terceros (solo si las aceptas)',
          paragraphs: [
            'Si aceptas la medición y la publicidad, Google (Google Ads y Analytics) puede guardar cookies para saber qué anuncios generan llamadas, mensajes y formularios.',
            'Si eliges "Solo las necesarias", no se carga la medición ni la publicidad de Google.',
          ],
        },
        {
          heading: 'Cómo cambiar tu decisión',
          paragraphs: ['Puedes cambiarla cuando quieras, de dos maneras:'],
          list: [
            'Con el botón "Preferencias de cookies" al final de la página de inicio.',
            'Desde la configuración de tu navegador, borrando o bloqueando las cookies.',
          ],
        },
        {
          heading: 'Enlaces a otros sitios',
          paragraphs: [
            'Los botones de WhatsApp llevan a una aplicación de otra empresa, con su propia política. Las demos las creamos nosotros, pero están alojadas en servicios de otras empresas (Lovable y Vercel). El sitio de Reyes Fish es de un cliente. Esta política no cubre esos sitios, que pueden usar sus propias cookies.',
          ],
        },
      ],
    },
  },
  en: {
    privacidad: {
      title: 'Privacy Policy',
      description:
        'What data Verona Digital Studio receives through its website and WhatsApp, how we use it and how to ask us to delete it.',
      updated: UPDATED.en,
      intro:
        'This policy explains, in simple terms, what information we receive when you contact us and what we do with it.',
      sections: [
        {
          heading: 'What data we receive',
          paragraphs: ['What you choose to share when you contact us, and a few details saved automatically when you submit a form:'],
          list: [
            'Name, business name, phone, service of interest and message, when you type them into our forms.',
            'Date, language, page, which form you used, any add-on services you selected and a request number, so it is not saved twice.',
            'What you tell us on WhatsApp or on a call.',
            'We never ask for bank details, passwords or Social Security numbers.',
          ],
        },
        {
          heading: 'How we use your data',
          paragraphs: [
            'We use your information to answer your request, prepare your proposal and, if you decide to work with us, carry out your project. Your name and phone are not used for anything else.',
          ],
        },
        {
          heading: 'We do not sell your data',
          paragraphs: [
            'We do not sell, rent or share your information with other companies so they can send you advertising.',
          ],
        },
        {
          heading: 'Third-party services',
          paragraphs: ['Some features of this site depend on other companies:'],
          list: [
            'WhatsApp: when you tap one of our WhatsApp buttons, the conversation moves to that app and is governed by its own privacy policy.',
            'Google Workspace: what you submit in our forms is saved in a private spreadsheet in our Google account and reaches us by email (Gmail).',
            'Google: if you accept measurement cookies, Google may record your visit and actions such as tapping the call or WhatsApp buttons and submitting a form (with the service you chose and the request number, without your name or phone), to help us know which ads bring in customers. If you do not accept them, Google measurement and advertising are not loaded.',
            'Hosting: the company where this site is hosted records technical data (such as your IP address) in order to display the page.',
          ],
        },
        {
          heading: 'Your rights',
          paragraphs: [
            'You can ask us to see, correct or delete any data we hold about you, at any time and at no cost. Text us on WhatsApp at 813-593-7504.',
          ],
        },
        {
          heading: 'How long we keep it',
          paragraphs: [
            'When you submit a form, your details are saved in a private spreadsheet in our Google account and reach us by email, so we can reply even if you do not send the WhatsApp message. We keep them as long as they help us handle your request or project, and we delete them when you ask. WhatsApp messages remain on your phone and ours.',
          ],
        },
        {
          heading: 'Changes to this policy',
          paragraphs: [
            'If this policy changes, we will publish the new version on this same page with an updated date.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      description:
        'What storage the Verona Digital Studio site uses, which third-party cookies it may load only with your permission, and how to change your decision.',
      updated: UPDATED_COOKIES.en,
      intro: 'Here we explain what this site stores in your browser and how you decide what can be used.',
      sections: [
        {
          heading: 'What cookies and local storage are',
          paragraphs: [
            'They are small text files that websites store in your browser to remember things, for example a preference. "Local storage" works the same way.',
          ],
        },
        {
          heading: 'What this site uses by default',
          paragraphs: ['Only what is needed to remember your preferences and avoid repeating a request:'],
          list: [
            'Cookie preferences (vds_consent): stores whether you accepted or declined measurement and advertising. It contains no personal data.',
            'Language (vds_lang): remembers which language you prefer for the site. It contains no personal data.',
            'Request number (vds_conversion): only if you submit a form. It prevents counting the same request twice and is deleted when you close the tab. It does not contain your name or phone.',
          ],
        },
        {
          heading: 'Third-party cookies (only if you accept them)',
          paragraphs: [
            'If you accept measurement and advertising, Google (Google Ads and Analytics) may store cookies to learn which ads generate calls, messages and forms.',
            'If you choose "Only necessary", Google measurement and advertising are not loaded.',
          ],
        },
        {
          heading: 'How to change your decision',
          paragraphs: ['You can change it at any time, in two ways:'],
          list: [
            'With the "Cookie preferences" button at the bottom of the home page.',
            'From your browser settings, by deleting or blocking cookies.',
          ],
        },
        {
          heading: 'Links to other sites',
          paragraphs: [
            'The WhatsApp buttons lead to an app run by another company, with its own policy. We created the demos, but they are hosted on other companies\' services (Lovable and Vercel). The Reyes Fish site belongs to a client. This policy does not cover those sites, which may use their own cookies.',
          ],
        },
      ],
    },
  },
}
