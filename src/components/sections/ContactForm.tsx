import {
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { ChevronDown } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { useLanguage } from '../../i18n'
import { newLeadId, openWhatsAppWith } from '../../lib/leads'
import { cn, SITE, waLink } from '../../lib/site'
import { trackConversion } from '../../lib/track'
import { useSelectedAddons } from '../../lib/selected-addons'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'

interface FormValues {
  name: string
  business: string
  service: string
  message: string
}

type FormField = keyof FormValues
type FieldEvent = ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>

const EMPTY_VALUES: FormValues = { name: '', business: '', service: '', message: '' }

// 16 px como mínimo: con menos, Safari en iPhone acerca la página al tocar un campo.
const FIELD =
  'w-full rounded-xl border bg-field px-4 text-base text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted focus:ring-4'
const FIELD_OK = 'border-line hover:border-line focus:border-ink/50 focus:ring-ink/15'
const FIELD_ERROR = 'border-error focus:border-error focus:ring-error/20'

function Field({
  id,
  label,
  optional = false,
  optionalText = '',
  error,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  /** Texto que acompaña a la etiqueta de un campo opcional. */
  optionalText?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {optional ? (
          <span className="font-medium text-muted"> {optionalText}</span>
        ) : (
          <span className="text-ink" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs font-semibold text-error">
          {error}
        </p>
      ) : null}
    </div>
  )
}

/**
 * Formulario de contacto. Al enviarlo se abre WhatsApp con todos los datos
 * ya escritos. El botón es un enlace real, así que los bloqueadores de
 * ventanas emergentes nunca lo impiden. Ese momento cuenta como conversión
 * de Google Ads (ver trackConversion en src/lib/track.ts).
 */
export function ContactForm() {
  const { t } = useLanguage()
  const text = t.contactForm
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES)
  // Campo trampa: debe seguir vacío. Si trae texto, quien rellenó el formulario es un robot.
  const [trap, setTrap] = useState('')
  const [attempted, setAttempted] = useState(false)
  const [sent, setSent] = useState(false)
  // Mejoras marcadas en la tabla de Add-ons: se muestran y se incluyen en el mensaje.
  const selectedAddons = useSelectedAddons()

  const serviceOptions = [...SERVICES.map((service) => t.services.items[service.id].title), text.notSure]

  /** Arma el mensaje que llega a WhatsApp con todos los datos del formulario. */
  const buildMessage = (current: FormValues): string => {
    const lines = [
      text.message.intro(current.name),
      text.message.business(current.business),
      text.message.service(current.service),
    ]
    if (current.message.trim() !== '') lines.push(text.message.note(current.message))
    if (selectedAddons.length > 0) {
      lines.push(text.addonsLine(selectedAddons.map((id) => t.addons.items[id].title).join(', ')))
    }
    return lines.join('\n')
  }

  const errors: Partial<Record<FormField, boolean>> = {
    name: values.name.trim().length < 2,
    business: values.business.trim().length < 2,
    service: values.service === '',
  }
  const isValid = !errors.name && !errors.business && !errors.service
  const errorFor = (field: FormField) => (attempted && errors[field] ? text.errors[field as keyof typeof text.errors] : '')
  const fieldClass = (field: FormField) => cn(FIELD, errorFor(field) ? FIELD_ERROR : FIELD_OK)

  const update = (field: FormField) => (event: FieldEvent) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setSent(false)
  }

  /** Marca el intento y devuelve si el formulario es válido. */
  const trySend = (): boolean => {
    // Campo trampa con contenido: no se marca el intento ni se abre WhatsApp. Sin avisos, para no
    // delatar dónde está la trampa.
    if (trap.trim() !== '') return false
    setAttempted(true)
    if (!isValid) return false
    setSent(true)
    return true
  }

  const openWhatsApp = (): void => {
    openWhatsAppWith(waLink(buildMessage(values)))
  }

  // Tecla Enter en un campo de texto: envía igual que el botón.
  const onEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (trySend()) openWhatsApp()
  }

  // Ctrl + Enter (o Cmd + Enter) dentro del mensaje: también envía.
  const onMessageKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || (!event.ctrlKey && !event.metaKey)) return
    event.preventDefault()
    if (trySend()) openWhatsApp()
  }

  /** Clic en el botón: si faltan datos, no se abre WhatsApp; solo se muestran los errores. */
  const onClickSend = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (!trySend()) event.preventDefault()
    else trackConversion(newLeadId())
  }

  return (
    <form noValidate onSubmit={(event) => event.preventDefault()} className="mt-6 grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contacto-nombre" label={text.name} error={errorFor('name')}>
          <input
            id="contacto-nombre"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={text.namePlaceholder}
            value={values.name}
            onChange={update('name')}
            onKeyDown={onEnter}
            aria-invalid={errorFor('name') !== ''}
            aria-describedby={errorFor('name') ? 'contacto-nombre-error' : undefined}
            className={cn(fieldClass('name'), 'h-12')}
          />
        </Field>

        <Field id="contacto-negocio" label={text.business} error={errorFor('business')}>
          <input
            id="contacto-negocio"
            name="organization"
            type="text"
            autoComplete="organization"
            placeholder={text.businessPlaceholder}
            value={values.business}
            onChange={update('business')}
            onKeyDown={onEnter}
            aria-invalid={errorFor('business') !== ''}
            aria-describedby={errorFor('business') ? 'contacto-negocio-error' : undefined}
            className={cn(fieldClass('business'), 'h-12')}
          />
        </Field>
      </div>

      <Field id="contacto-servicio" label={text.service} error={errorFor('service')}>
        <div className="relative">
          <select
            id="contacto-servicio"
            name="service"
            autoComplete="off"
            value={values.service}
            onChange={update('service')}
            aria-invalid={errorFor('service') !== ''}
            aria-describedby={errorFor('service') ? 'contacto-servicio-error' : undefined}
            className={cn(
              fieldClass('service'),
              'h-12 cursor-pointer appearance-none pr-11',
              values.service === '' && 'text-muted',
            )}
          >
            <option value="" disabled>
              {text.servicePlaceholder}
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </div>
      </Field>

      <Field id="contacto-mensaje" label={text.messageLabel} optional optionalText={text.optional} error={errorFor('message')}>
        <textarea
          id="contacto-mensaje"
          name="message"
          rows={4}
          placeholder={text.messagePlaceholder}
          value={values.message}
          onChange={update('message')}
          onKeyDown={onMessageKeyDown}
          className={cn(fieldClass('message'), 'resize-none py-3 leading-relaxed')}
        />
      </Field>

      {selectedAddons.length > 0 ? (
        <div className="rounded-xl border border-ink/50 bg-ink/10 p-4">
          <p className="text-sm font-semibold text-ink">
            {text.selectedAddons}
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {selectedAddons.map((id) => (
              <li
                key={id}
                className="rounded-lg border border-line bg-field px-3 py-1 text-xs font-semibold text-ink"
              >
                {t.addons.items[id].title}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Campo trampa contra robots. Invisible para las personas; los lectores de pantalla sí lo
          encuentran y su etiqueta pide dejarlo vacío. Fuera del recorrido con Tab y del autocompletado. */}
      <div className="sr-only">
        <label htmlFor="contacto-sitio-web">{text.honeypot}</label>
        <input
          id="contacto-sitio-web"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      {/* Con datos incompletos el enlace no lleva a WhatsApp (tampoco con clic central o derecho). */}
      <ActionLink
        variant="whatsapp"
        size="lg"
        external
        href={isValid && trap.trim() === '' ? waLink(buildMessage(values)) : '#contacto'}
        onClick={onClickSend}
        className="mt-1 w-full"
      >
        <WhatsAppIcon className="size-5" />
        {text.submit}
      </ActionLink>

      <p className="text-center text-xs leading-relaxed text-muted" aria-live="polite">
        {sent ? text.sentNote : text.readyNote(SITE.phoneDisplay)}
      </p>
    </form>
  )
}
