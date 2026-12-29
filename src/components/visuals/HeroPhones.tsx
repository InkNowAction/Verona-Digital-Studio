import alisio from '../../assets/portada/alisio.webp'
import barberia from '../../assets/portada/barberia.webp'
import reyesFish from '../../assets/portada/reyes-fish.webp'
import { useLanguage } from '../../i18n'
import { cn } from '../../lib/site'

function Phone({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div
      className={cn(
        'absolute overflow-hidden rounded-[1.5rem] border-4 border-frame bg-frame lg:rounded-[2.25rem] lg:border-[6px]',
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        width={480}
        height={985}
        decoding="async"
        className="block h-auto w-full rounded-[1.25rem] lg:rounded-[1.875rem]"
      />
    </div>
  )
}

/**
 * Portada: trabajos de verdad en tres celulares que asoman desde el borde de abajo.
 * En el centro va un cliente publicado y a los lados dos demos; la nota lo dice, para no dar a
 * entender que las demos son clientes. Las capturas ligeras están en src/assets/portada.
 */
export function HeroPhones({ className }: { className?: string }) {
  const { t } = useLanguage()

  return (
    <figure className={className}>
      <div className="relative aspect-[3/2] overflow-hidden border-b-2 border-ink/40">
        <Phone src={alisio} alt={t.hero.showcaseDemo(t.hero.showcaseHvac)} className="left-0 top-[16%] w-[32%]" />
        <Phone src={barberia} alt={t.hero.showcaseDemo(t.hero.showcaseBarber)} className="right-0 top-[16%] w-[32%]" />
        <Phone src={reyesFish} alt={t.hero.showcaseReal} className="left-1/2 top-0 w-[34%] -translate-x-1/2" />
      </div>
      <figcaption className="mt-3 text-pretty text-sm leading-snug text-muted lg:text-[15px]">
        {t.hero.showcaseNote}
      </figcaption>
    </figure>
  )
}
