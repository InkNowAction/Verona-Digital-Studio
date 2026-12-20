import { useSyncExternalStore } from 'react'
import type { AddonId } from '../i18n/parts/addons'

/**
 * Add-ons marcados por el visitante. Se comparten entre la tabla de Add-ons
 * y el formulario de contacto, que los incluye en el mensaje de WhatsApp.
 * Solo se recuerdan mientras la página está abierta.
 */
let selected: readonly AddonId[] = []
const listeners = new Set<() => void>()

function emit(): void {
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): readonly AddonId[] {
  return selected
}

/** Add-ons marcados en este momento. */
export function useSelectedAddons(): readonly AddonId[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

export function isAddonSelected(id: AddonId): boolean {
  return selected.includes(id)
}

/** Marca o desmarca un add-on. */
export function toggleAddon(id: AddonId): void {
  selected = selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]
  emit()
}

/** Desmarca todos. */
export function clearAddons(): void {
  if (selected.length === 0) return
  selected = []
  emit()
}
