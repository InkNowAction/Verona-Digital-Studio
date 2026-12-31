/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  SOLICITUDES DE LA WEB → HOJA DE GOOGLE + CORREO
 *
 *  Este código vive en Google Apps Script, dentro de la hoja "Solicitudes web".
 *  No forma parte del sitio: la web solo le envía cada solicitud del formulario.
 *
 *  Qué hace con cada solicitud:
 *    1. La agrega como una fila nueva en la primera pestaña de la hoja.
 *    2. Te manda un correo (a la cuenta de Google dueña de la hoja) con los datos.
 *    3. Responde {"ok": true} para que la web cuente la conversión de Google Ads.
 *
 *  Instalación (una sola vez, desde la computadora):
 *    1. Abre la hoja → Extensiones → Apps Script.
 *    2. Borra lo que trae el editor, pega este archivo completo y guarda.
 *    3. Elige la función "probar" y pulsa Ejecutar. Google te pide permiso para usar la hoja y
 *       enviar correos desde tu cuenta: acéptalo. Debe aparecer una fila de prueba y llegarte un correo.
 *    4. Implementar → Nueva implementación → tipo "Aplicación web".
 *       Ejecutar como: "Yo". Quién tiene acceso: "Cualquier usuario".
 *    5. Copia la "URL de la aplicación web" (termina en /exec) y pégala en LEADS_ENDPOINT,
 *       en src/lib/leads.ts.
 *
 *  Si cambias este código más adelante: Implementar → Gestionar implementaciones → editar →
 *  Versión "Nueva versión". Así la dirección /exec sigue siendo la misma.
 * ═══════════════════════════════════════════════════════════════════════════
 */

/** Largo máximo de cada dato (lo que pase de ahí se recorta). */
const LIMITES = { id: 64, form: 20, lang: 5, name: 80, business: 120, phone: 30, service: 80, message: 1500, page: 120 }

/** Recibe la solicitud que envía la web. */
function doPost(e) {
  try {
    const datos = JSON.parse((e && e.postData && e.postData.contents) || '{}')
    const solicitud = limpiar(datos)

    // Datos incompletos: no se guarda nada.
    const digitos = solicitud.phone.replace(/\D/g, '').length
    if (
      solicitud.id === '' ||
      solicitud.name.length < 2 ||
      solicitud.business.length < 2 ||
      solicitud.service === '' ||
      digitos < 10 ||
      digitos > 15
    ) {
      return respuesta(false)
    }

    // El mismo envío llega una sola vez (por si el navegador lo repite).
    const cache = CacheService.getScriptCache()
    const clave = 'solicitud:' + solicitud.id
    if (cache.get(clave)) return respuesta(true)

    const lock = LockService.getScriptLock()
    lock.waitLock(10000)
    try {
      if (cache.get(clave)) return respuesta(true)
      guardar(solicitud)
      cache.put(clave, '1', 21600) // 6 horas
    } finally {
      lock.releaseLock()
    }

    // Ya está guardada: si el correo falla (Google limita cuántos se mandan al día), la solicitud cuenta igual.
    try {
      avisar(solicitud)
    } catch (error) {
      console.error(error)
    }
    return respuesta(true)
  } catch (error) {
    console.error(error)
    return respuesta(false)
  }
}

/** Abrir la dirección /exec en el navegador solo muestra que el servicio está activo. */
function doGet() {
  return respuesta(true)
}

/** Prueba desde el editor: agrega una fila de ejemplo y te manda el correo. */
function probar() {
  const salida = doPost({
    postData: {
      contents: JSON.stringify({
        id: 'prueba-' + Date.now(),
        form: 'prueba',
        lang: 'es',
        name: 'Prueba Verona',
        business: 'Negocio de prueba',
        phone: '+1 813 555 0100',
        service: 'Webs Informativas',
        message: 'Solicitud de prueba desde el editor de Apps Script.',
        page: '/',
      }),
    },
  })
  console.log(salida.getContent())
}

function limpiar(datos) {
  const solicitud = {}
  Object.keys(LIMITES).forEach(function (campo) {
    const valor = datos && datos[campo] != null ? String(datos[campo]) : ''
    // Fuera caracteres de control (menos los saltos de línea del mensaje) y espacios de más.
    solicitud[campo] = valor
      .replace(campo === 'message' ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, ' ')
      .trim()
      .slice(0, LIMITES[campo])
  })
  return solicitud
}

/** Un texto que empieza con =, +, - o @ se guarda como texto, no como fórmula. */
function comoTexto(valor) {
  return /^[=+\-@]/.test(valor) ? "'" + valor : valor
}

function guardar(s) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(['Fecha', 'Formulario', 'Idioma', 'Nombre', 'Negocio', 'Teléfono', 'Servicio', 'Mensaje', 'Página', 'ID'])
  }
  hoja.appendRow([
    new Date(),
    comoTexto(s.form),
    comoTexto(s.lang),
    comoTexto(s.name),
    comoTexto(s.business),
    comoTexto(s.phone),
    comoTexto(s.service),
    comoTexto(s.message),
    comoTexto(s.page),
    comoTexto(s.id),
  ])
}

function avisar(s) {
  const formulario = s.form === 'contact' ? 'formulario de contacto' : s.form === 'short' ? 'formulario corto' : s.form
  const lineas = [
    'Nueva solicitud desde verona-digital-studio.com (' + formulario + ', idioma ' + s.lang + ').',
    '',
    'Nombre: ' + s.name,
    'Negocio: ' + s.business,
    'Teléfono: ' + s.phone,
    'Servicio: ' + s.service,
  ]
  if (s.message) lineas.push('Mensaje: ' + s.message)
  lineas.push('', 'Todas las solicitudes: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl())

  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'Nueva solicitud web: ' + s.name + ' (' + s.business + ')',
    body: lineas.join('\n'),
  })
}

function respuesta(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON)
}
