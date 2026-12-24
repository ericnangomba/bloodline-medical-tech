import type { GenuinePhoto } from './content'

/** Type-safe photo lookup by index; cycles safely if a list is shorter. */
export function photoFor(list: readonly GenuinePhoto[], index: number): GenuinePhoto {
  if (list.length === 0) {
    throw new Error('Photo list must contain at least one photograph')
  }
  return list[((index % list.length) + list.length) % list.length]
}
