import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import { SERVICES } from '../data/services'
import { useLanguage } from '../i18n'
import { cn } from '../lib/site'
import {
  createLead,
  leadWhatsAppLink,
  openWhatsAppWith,
  saveLead,
  validateLead,
  type LeadErrors,
  type LeadValues,
} from '../lib/leads'
import { navigate } from '../lib/router'
import { trackEvent } from '../lib/track'
import { WhatsAppIcon } from './icons/WhatsAppIcon'
import { actionClasses } from './ui/ActionLink'
import { PrivacyNote } from './ui/PrivacyNote'

const EMPTY: LeadValues = { name: '', business: '', phone: '', service: '' }

/** Orden en que se revisan los campos. Coincide con el id de cada uno. */
const FIELDS: readonly (keyof LeadValues)[] = ['name', 'business', 'phone', 'service']
const FIELD_ID: Record<keyof LeadValues, string> = {
  name: 'lead-name',
  business: 'lead-business',
  phone: 'lead-phone',
  service: 'lead-service',
}

// Etiqueta visible encima de cada campo (el marcador de posición solo es un ejemplo).
const LABEL = 'mb-1 block text-xs font-medium text-slate-300'
// 16 px como mínimo: con menos, Safari en iPhone acerca la página al tocar un campo.
const FIELD =
  'h-11 w-full rounded-xl border bg-navy-950/70 px-3.5 text-base text-white outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-400 focus:ring-4'
const FIELD_OK = 'border-navy-600 hover:border-navy-500 focus:border-electric-400/80 focus:ring-electric-400/15'
const FIELD_ERROR = 'border-red-400/80 focus:border-red-300/80 focus:ring-red-400/15'

/**
 * Formulario corto del inicio (celular y tableta): Nombre, Negocio, Teléfono y Servicio.
 *
 * Al enviarlo, la solicitud se guarda en tu hoja de Google (ver saveLead en src/lib/leads.ts), se
 * abre WhatsApp con la solicitud ya escrita, dentro del mismo toque, y se pasa a la página de gracias
 * (/gracias/). Así te llega aunque el visitante no pulse "Enviar" en WhatsApp. La página de gracias
 * le pide que lo envíe y repite el enlace por si el navegador bloqueó la ventana.
 */
export function LeadForm() {
  const { lang, t } = useLanguage()
  const [values, setValues] = useState<LeadValues>(EMPTY)
  const [attempted, setAttempted] = useState(false)
  // Campo trampa: debe seguir vacío. Si trae texto, quien rellenó el formulario es un robot.
  const [trap, setTrap] = useState('')

  const serviceOptions = [...SERVICES.map((service) => t.services.items[service.id].title), t.leadForm.notSure]
  const errors: LeadErrors = validateLead(values)
  const firstField = FIELDS.find((field) => errors[field])
  const errorFor = (field: keyof LeadValues) => (attempted && errors[field] ? t.leadForm.errors[field] : undefined)
  const fieldClass = (field: keyof LeadValues) => cn(FIELD, errorFor(field) ? FIELD_ERROR : FIELD_OK)

  const update = (field: keyof LeadValues) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Campo trampa con contenido: no se crea la solicitud ni se abre WhatsApp. Sin avisos, para no
    // delatar dónde está la trampa.
    if (trap.trim() !== '') return
    setAttempted(true)
    // Lleva el cursor al primer campo incompleto.
    if (firstField) {
      document.getElementById(FIELD_ID[firstField])?.focus()
      return
    }

    const lead = createLead(values)
    // Registra el envío (sin datos personales: solo qué servicio eligió).
    trackEvent('submit_lead', { service: lead.service, form: 'short' })
    // Guarda la solicitud en tu hoja de Google (y ahí cuenta la conversión), sin esperar la respuesta.
    void saveLead({ ...lead, form: 'short', lang, message: '' })
    // Abre WhatsApp con la solicitud escrita, dentro del mismo toque.
    openWhatsAppWith(leadWhatsAppLink(lead, t), lead.id)
    navigate('/gracias/', { lead })
  }

  return (
    <form
      id="formulario-rapido"
      noValidate
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-navy-800/70 p-4 shadow-[0_24px_70px_-40px_rgba(0,0,0,0.95)] backdrop-blur-md"
    >
      <p className="text-sm font-semibold text-white">
        {t.leadForm.heading1}{' '}
        <span className="hidden font-medium text-slate-400 sm:inline">{t.leadForm.heading2}</span>
      </p>

      <div className="mt-3 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className={LABEL}>
            {t.leadForm.name}
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t.leadForm.namePlaceholder}
            aria-invalid={errorFor('name') ? 'true' : undefined}
            aria-describedby={errorFor('name') ? 'lead-error' : undefined}
            value={values.name}
            onChange={update('name')}
            className={fieldClass('name')}
          />
        </div>
        <div>
          <label htmlFor="lead-business" className={LABEL}>
            {t.leadForm.business}
          </label>
          <input
            id="lead-business"
            name="organization"
            type="text"
            autoComplete="organization"
            placeholder={t.leadForm.businessPlaceholder}
            aria-invalid={errorFor('business') ? 'true' : undefined}
            aria-describedby={errorFor('business') ? 'lead-error' : undefined}
            value={values.business}
            onChange={update('business')}
            className={fieldClass('business')}
          />
        </div>
        <div>
          <label htmlFor="lead-phone" className={LABEL}>
            {t.leadForm.phone}
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t.leadForm.phonePlaceholder}
            aria-invalid={errorFor('phone') ? 'true' : undefined}
            aria-describedby={errorFor('phone') ? 'lead-error' : undefined}
            value={values.phone}
            onChange={update('phone')}
            className={fieldClass('phone')}
          />
        </div>
        <div>
          <label htmlFor="lead-service" className={LABEL}>
            {t.leadForm.service}
          </label>
          <div className="relative">
            <select
              id="lead-service"
              name="service"
              autoComplete="off"
              aria-invalid={errorFor('service') ? 'true' : undefined}
              aria-describedby={errorFor('service') ? 'lead-error' : undefined}
              value={values.service}
              onChange={update('service')}
              className={cn(fieldClass('service'), 'cursor-pointer appearance-none pr-11', values.service === '' && 'text-slate-400')}
            >
              <option value="" disabled>
                {t.leadForm.servicePlaceholder}
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Campo trampa contra robots. Invisible para las personas; los lectores de pantalla sí lo
          encuentran y su etiqueta pide dejarlo vacío. Fuera del recorrido con Tab y del autocompletado. */}
      <div className="sr-only">
        <label htmlFor="lead-sitio-web">{t.leadForm.honeypot}</label>
        <input
          id="lead-sitio-web"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      <button type="submit" className={actionClasses('whatsapp', 'md', 'mt-3 w-full')}>
        <WhatsAppIcon className="size-5" />
        {t.leadForm.submit}
      </button>

      <p
        id="lead-error"
        role={attempted && firstField ? 'alert' : undefined}
        className={cn(
          'mt-2.5 text-center text-xs font-semibold',
          attempted && firstField ? 'text-red-300' : 'font-medium text-slate-400',
        )}
      >
        {attempted && firstField ? t.leadForm.errors[firstField] : t.leadForm.privacy}
      </p>
      <PrivacyNote />
    </form>
  )
}
