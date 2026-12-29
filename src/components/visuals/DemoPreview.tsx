import { cn } from '../../lib/site'

/**
 * Captura de una demo dentro de su marco de navegador: carga diferida y recortada desde
 * arriba (object-top), para que se vean el menú y el titular. Sin "imageSrc" el marco
 * queda vacío.
 */
export function DemoPreview({
  imageSrc,
  alt,
  className,
}: {
  /** Captura de la demo: la imagen importada que trae "image" en src/data/demos.ts. */
  imageSrc: string
  /** Texto alternativo de la captura, en el idioma de la página. */
  alt: string
  className?: string
}) {
  if (!imageSrc) return null

  return (
    <img
      src={imageSrc}
      alt={alt}
      width={720}
      height={1360}
      loading="lazy"
      decoding="async"
      className={cn('object-cover object-top', className)}
    />
  )
}
