import type { Tone, TreeState } from '../types'

/** Python heapq semantics, so the drawn heap matches what Python would build. */
export function heappush<T>(h: T[], x: T, lt: (a: T, b: T) => boolean) {
  h.push(x)
  let i = h.length - 1
  while (i > 0) {
    const p = (i - 1) >> 1
    if (!lt(h[i], h[p])) break
    ;[h[i], h[p]] = [h[p], h[i]]
    i = p
  }
}

export function heappop<T>(h: T[], lt: (a: T, b: T) => boolean): T {
  const top = h[0]
  const last = h.pop()!
  if (h.length) {
    h[0] = last
    let i = 0
    for (;;) {
      const l = 2 * i + 1, r = l + 1
      let m = i
      if (l < h.length && lt(h[l], h[m])) m = l
      if (r < h.length && lt(h[r], h[m])) m = r
      if (m === i) break
      ;[h[i], h[m]] = [h[m], h[i]]
      i = m
    }
  }
  return top
}

/** Draw a heap array as its implicit binary tree. */
export function heapTree(vals: (number | string)[], label?: string, tones: Record<number, Tone> = {}): TreeState {
  const n = vals.length
  return {
    label, tones,
    root: n ? 0 : null,
    nodes: Object.fromEntries(vals.map((v, i) => [i, { val: v, left: 2 * i + 1 < n ? 2 * i + 1 : null, right: 2 * i + 2 < n ? 2 * i + 2 : null }])),
  }
}

/** Python heapq.heapify (sift-down from the last parent). */
export function heapify<T>(h: T[], lt: (a: T, b: T) => boolean) {
  for (let s = (h.length >> 1) - 1; s >= 0; s--) {
    let i = s
    for (;;) {
      const l = 2 * i + 1, r = l + 1
      let m = i
      if (l < h.length && lt(h[l], h[m])) m = l
      if (r < h.length && lt(h[r], h[m])) m = r
      if (m === i) break
      ;[h[i], h[m]] = [h[m], h[i]]
      i = m
    }
  }
}

export const numLt = (a: number, b: number) => a < b
export function tupleLt(a: (number | string)[], b: (number | string)[]) {
  for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a[i] < b[i]
  return a.length < b.length
}
