import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import { SERVICES } from '../data/services'
import { cn } from '../lib/site'
import { createLead, validateLead, type LeadErrors, type LeadValues } from '../lib/leads'
import { navigate } from '../lib/router'
import { trackEvent } from '../lib/track'
import { WhatsAppIcon } from './icons/WhatsAppIcon'
import { actionClasses } from './ui/ActionLink'

const NOT_SURE = 'Aún no lo tengo claro'
const SERVICE_OPTIONS: readonly string[] = [...SERVICES.map((service) => service.title), NOT_SURE]

const EMPTY: LeadValues = { name: '', business: '', phone: '', service: '' }

/** Orden en que se revisan los campos. Coincide con el id de cada uno. */
const FIELDS: readonly (keyof LeadValues)[] = ['name', 'business', 'phone', 'service']
const FIELD_ID: Record<keyof LeadValues, string> = {
  name: 'lead-name',
  business: 'lead-business',
  phone: 'lead-phone',
  service: 'lead-service',
}

const FIELD =
  'h-11 w-full rounded-xl border bg-navy-950/70 px-3.5 text-sm text-white outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-500 focus:ring-4 sm:text-[15px]'
const FIELD_OK = 'border-navy-600 hover:border-navy-500 focus:border-electric-400/80 focus:ring-electric-400/15'
const FIELD_ERROR = 'border-red-400/80 focus:border-red-300/80 focus:ring-red-400/15'

/**
 * Formulario corto del inicio (celular y tableta): Nombre, Negocio, Teléfono y Servicio.
 * Al enviarlo se abre la página de gracias (/gracias).
 */
export function LeadForm() {
  const [values, setValues] = useState<LeadValues>(EMPTY)
  const [attempted, setAttempted] = useState(false)

  const errors: LeadErrors = validateLead(values)
  const isValid = FIELDS.every((field) => errors[field] === '')
  const errorFor = (field: keyof LeadValues) => (attempted ? errors[field] : undefined)
  const fieldClass = (field: keyof LeadValues) => cn(FIELD, errorFor(field) ? FIELD_ERROR : FIELD_OK)
  const firstError = attempted ? FIELDS.map((field) => errors[field]).find(Boolean) : undefined

  const update = (field: keyof LeadValues) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAttempted(true)
    if (!isValid) {
      // Lleva el cursor al primer campo incompleto.
      const first = FIELDS.find((field) => errors[field] !== '')
      if (first) document.getElementById(FIELD_ID[first])?.focus()
      return
    }

    const lead = createLead(values)
    // Registra el envío (sin datos personales: solo qué servicio eligió).
    trackEvent('submit_lead', { service: lead.service, form: 'short' })
    navigate('/gracias/', { lead })
  }

  return (
    <form
      id="formulario-rapido"
      noValidate
      onSubmit={onSubmit}
      className="rounded-2xl border border-navy-700/80 bg-navy-800/70 p-4 shadow-[0_24px_70px_-40px_rgba(0,0,0,0.95)] backdrop-blur-md"
    >
      <p className="text-sm font-semibold text-white">
        ¿Prefieres que te llamemos?{' '}
        <span className="hidden font-medium text-slate-400 min-[390px]:inline">Déjanos tus datos.</span>
      </p>

      <div className="mt-3 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2">
        <input
          id="lead-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Tu nombre"
          aria-label="Nombre"
          aria-invalid={errorFor('name') ? 'true' : undefined}
          aria-describedby={errorFor('name') ? 'lead-error' : undefined}
          value={values.name}
          onChange={update('name')}
          className={fieldClass('name')}
        />
        <input
          id="lead-business"
          name="organization"
          type="text"
          autoComplete="organization"
          placeholder="Tu negocio"
          aria-label="Negocio"
          aria-invalid={errorFor('business') ? 'true' : undefined}
          aria-describedby={errorFor('business') ? 'lead-error' : undefined}
          value={values.business}
          onChange={update('business')}
          className={fieldClass('business')}
        />
        <input
          id="lead-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Tu teléfono"
          aria-label="Teléfono"
          aria-invalid={errorFor('phone') ? 'true' : undefined}
          aria-describedby={errorFor('phone') ? 'lead-error' : undefined}
          value={values.phone}
          onChange={update('phone')}
          className={fieldClass('phone')}
        />
        <div className="relative">
          <select
            id="lead-service"
            name="service"
            autoComplete="off"
            aria-label="Servicio"
            aria-invalid={errorFor('service') ? 'true' : undefined}
            aria-describedby={errorFor('service') ? 'lead-error' : undefined}
            value={values.service}
            onChange={update('service')}
            className={cn(fieldClass('service'), 'cursor-pointer appearance-none pr-11', values.service === '' && 'text-slate-500')}
          >
            <option value="" disabled>
              Servicio
            </option>
            {SERVICE_OPTIONS.map((option) => (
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

      <button type="submit" className={actionClasses('whatsapp', 'md', 'mt-3 w-full')}>
        <WhatsAppIcon className="size-5" />
        Quiero que me llamen
      </button>

      <p
        id="lead-error"
        role={firstError ? 'alert' : undefined}
        className={cn('mt-2.5 text-center text-xs font-semibold', firstError ? 'text-red-300' : 'font-medium text-slate-500')}
      >
        {firstError ?? 'Sin compromiso. Te respondemos lo antes posible.'}
      </p>
    </form>
  )
}
