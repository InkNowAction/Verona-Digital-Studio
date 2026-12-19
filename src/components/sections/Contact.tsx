import { Globe, MapPin, Phone } from 'lucide-react'
import { SITE, TEL_LINK, waLink } from '../../lib/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'
import { ActionLink } from '../ui/ActionLink'
import { CONTAINER, GlassCard, SectionHeading } from '../ui/Primitives'
import { ContactForm } from './ContactForm'

/** Llamado a la acción final: WhatsApp, llamada directa y formulario. */
export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-[-20%] left-1/2 size-[720px] -translate-x-1/2 rounded-full bg-electric-400/[0.07] blur-[160px]" />
      </div>

      <div className={CONTAINER}>
        <GlassCard
          data-reveal=""
          className="overflow-hidden rounded-3xl bg-navy-800/80 backdrop-blur-md"
        >
          <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 size-[480px] rounded-full bg-electric-400/[0.12] blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-24 size-[440px] rounded-full bg-whatsapp/[0.1] blur-[130px]"
          />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
            {/* Invitación y contacto directo */}
            <div className="flex flex-col lg:justify-center">
              <SectionHeading
                id="contacto-titulo"
                eyebrow="Contacto"
                title={
                  <>
                    Tu negocio merece estar en Google. <span className="text-gradient">Empieza hoy.</span>
                  </>
                }
                lead="Escríbenos, cuéntanos tu idea y te mostramos una propuesta visual real antes de lanzar. Atendemos negocios locales y latinos en Tampa Bay y en todo EE. UU."
              />

              <div className="mt-8 grid gap-3">
                <ActionLink variant="whatsapp" size="lg" external href={waLink()} className="w-full">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-950/[0.12]">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-xs font-semibold text-navy-950/70">Escríbenos por WhatsApp</span>
                    <span className="mt-0.5 text-xl font-extrabold tracking-tight tabular-nums">
                      {SITE.phoneDisplay}
                    </span>
                  </span>
                </ActionLink>

                <ActionLink size="lg" href={TEL_LINK} className="w-full">
                  <Phone className="size-4" aria-hidden="true" />
                  Llamar ahora · {SITE.phoneDisplay}
                </ActionLink>
              </div>

              <ul className="mt-8 space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-3">
                  <Globe className="size-4 shrink-0 text-electric-400" aria-hidden="true" />
                  <a
                    href={SITE.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-200 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-electric-400"
                  >
                    {SITE.domain}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-electric-400" aria-hidden="true" />
                  <span>
                    {SITE.location} · {SITE.audience}
                  </span>
                </li>
              </ul>
            </div>

            {/* Formulario */}
            <div className="rounded-2xl border border-navy-700 bg-navy-950/70 p-6 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight text-white">Cuéntanos sobre tu proyecto</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Completa los datos y continúa directo por WhatsApp.
              </p>
              <ContactForm />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
