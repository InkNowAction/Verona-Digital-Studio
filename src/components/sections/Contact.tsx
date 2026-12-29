import { Globe, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { SITE, TEL_LINK, waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, SECTION, SectionHeading } from '../ui/Primitives'
import { ContactForm } from './ContactForm'

/** Llamado a la acción final: WhatsApp, llamada directa y formulario. */
export function Contact() {
  const { t } = useLanguage()

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className={SECTION}
    >

      <div className={CONTAINER}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Invitación y contacto directo */}
            <div className="flex flex-col ">
              <SectionHeading
                id="contacto-titulo"
                title={
                  <>
                    {t.contact.titleA} {t.contact.titleB}
                  </>
                }
                lead={t.contact.lead}
              />

              <div className="mt-8 grid gap-3">
                <ActionLink variant="whatsapp" size="lg" external href={waLink(t.messages.default)} className="w-full">
                  <WhatsAppIcon className="size-7 shrink-0" />
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-xs font-semibold">{t.contact.whatsapp}</span>
                    <span className="mt-0.5 text-xl font-bold tracking-tight tabular-nums">
                      {SITE.phoneDisplay}
                    </span>
                  </span>
                </ActionLink>

                <ActionLink size="lg" href={TEL_LINK} className="w-full">
                  <Phone className="size-4" aria-hidden="true" />
                  {t.contact.call} · {SITE.phoneDisplay}
                </ActionLink>
              </div>

              <ul className="mt-8 space-y-3 text-sm text-muted">
                <li className="flex items-center gap-3">
                  <Globe className="size-4 shrink-0 text-ink" aria-hidden="true" />
                  <a
                    href={SITE.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    {SITE.domain}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-ink" aria-hidden="true" />
                  <span>{t.contact.location}</span>
                </li>
              </ul>
            </div>

            {/* Formulario */}
            <div className="rounded-2xl border border-line bg-surface p-5 sm:p-8">
              <h3 className="font-display text-[2rem] font-bold leading-none">{t.contact.formTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.contact.formLead}</p>
              <ContactForm />
            </div>
        </div>
      </div>
    </section>
  )
}
