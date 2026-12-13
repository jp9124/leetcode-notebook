import type { Frame } from '../types'

export function numArray(input: any, key: string, min = 1, max = 16): number[] {
  const v = input?.[key]
  if (!Array.isArray(v) || !v.every((x) => typeof x === 'number' && Number.isFinite(x)))
    throw new Error(`"${key}" must be an array of numbers`)
  if (v.length < min || v.length > max) throw new Error(`"${key}" must have ${min}–${max} items`)
  return v
}

export function text(input: any, key: string, min = 1, max = 20): string {
  const v = input?.[key]
  if (typeof v !== 'string') throw new Error(`"${key}" must be a string`)
  if (v.length < min || v.length > max) throw new Error(`"${key}" must have ${min}–${max} characters`)
  return v
}

export function integer(input: any, key: string, min: number, max: number): number {
  const v = input?.[key]
  if (!Number.isInteger(v) || v < min || v > max) throw new Error(`"${key}" must be an integer from ${min} to ${max}`)
  return v
}

/** Collects frames, deep-copying each so later mutation can't leak backwards. */
export function recorder() {
  const frames: Frame[] = []
  return {
    frames,
    push(f: Frame) {
      if (frames.length > 400) throw new Error('Input produces too many steps — try a smaller one')
      frames.push(structuredClone(f))
    },
  }
}

export function intervalList(input: any, key: string, min = 1, max = 8): [number, number][] {
  const v = input?.[key]
  if (!Array.isArray(v) || !v.every((x) => Array.isArray(x) && x.length === 2 && x.every((y: unknown) => Number.isInteger(y) && (y as number) >= 0 && (y as number) <= 40) && x[0] <= x[1]))
    throw new Error(`"${key}" must be [start, end] pairs with 0 ≤ start ≤ end ≤ 40`)
  if (v.length < min || v.length > max) throw new Error(`"${key}" must have ${min}–${max} intervals`)
  return v.map((x) => [x[0], x[1]])
}
