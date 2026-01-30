import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// `cn` is a small helper that composes className values using
// `clsx` (conditional joining) and `twMerge` (smart Tailwind merging).
// Use this to keep class logic concise in components.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
