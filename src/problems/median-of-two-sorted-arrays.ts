import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

const fmt = (x: number) => (x === Infinity ? '∞' : x === -Infinity ? '-∞' : x)

export const findMedianSortedArrays: Problem = {
  id: 4,
  slug: 'median-of-two-sorted-arrays',
  title: 'Median of Two Sorted Arrays',
  difficulty: 'Hard',
  category: 'Binary Search',
  prompt: 'Return the median of two sorted arrays `A` and `B` combined, in O(log(min(m, n))).',
  intuition: 'The median splits the combined data into a left half and a right half where everything on the left ≤ everything on the right. Choose how many elements the left half takes from A (i); then it must take j = half − i from B. The split is correct when A[i−1] ≤ B[j] and B[j−1] ≤ A[i]. Binary-search i: if A\'s left side is too big, take fewer from A; otherwise take more.',
  steps: [
    'Make A the shorter array, and binary-search i in [0, len(A)].',
    'j = half − i. Read the four border values, using ±∞ past the ends.',
    'Valid split → the median comes from the border values (odd: min of the right sides; even: average of the two middles).',
    'Aleft > Bright → hi = i − 1; otherwise lo = i + 1.',
  ],
  time: 'O(log min(m, n))',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['Searching the shorter array guarantees j stays in range.', 'With half = total // 2, an odd total puts the extra element on the right, so the median is min(Aright, Bright).'],
  code: `def findMedianSortedArrays(A, B):
    if len(A) > len(B):
        A, B = B, A                      # binary search the shorter one
    total = len(A) + len(B)
    half = total // 2
    lo, hi = 0, len(A)
    while True:
        i = (lo + hi) // 2               # take i from A ...
        j = half - i                     # ... and the rest from B
        Aleft = A[i - 1] if i > 0 else float('-inf')
        Aright = A[i] if i < len(A) else float('inf')
        Bleft = B[j - 1] if j > 0 else float('-inf')
        Bright = B[j] if j < len(B) else float('inf')
        if Aleft <= Bright and Bleft <= Aright:   # valid partition
            if total % 2:
                return min(Aright, Bright)
            return (max(Aleft, Bleft) + min(Aright, Bright)) / 2
        if Aleft > Bright:
            hi = i - 1
        else:
            lo = i + 1`,
  examples: [{ label: 'Odd total', input: { A: [1, 3, 8, 9, 15], B: [7, 11, 18, 19, 21, 25] } }, { label: 'Even total', input: { A: [1, 2], B: [3, 4] } }, { label: 'Skewed', input: { A: [23, 26, 31, 35], B: [3, 5, 7, 9, 11, 16] } }],
  visualize(input) {
    let A = numArray(input, 'A', 0, 8), B = numArray(input, 'B', 0, 8)
    if ([A, B].some((l) => l.some((x, i) => i && x < l[i - 1]))) throw new Error('both arrays must be sorted')
    if (!A.length && !B.length) throw new Error('at least one array must be non-empty')
    const { frames, push } = recorder()
    if (A.length > B.length) [A, B] = [B, A]
    const total = A.length + B.length, half = total >> 1
    let lo = 0, hi = A.length
    const split = (arr: number[], k: number, bad: boolean, ok: boolean): Record<number, Tone> => Object.fromEntries(arr.map((_, x) => [x, ok ? (x < k ? 'found' : 'muted') : x < k ? (bad ? 'bad' : 'compare') : 'none']).filter(([, t]) => t !== 'none')) as Record<number, Tone>
    push({ note: `A is the shorter array. The left half must hold ${half} of the ${total} values.`, line: 6, arrays: [{ label: 'A', values: A }, { label: 'B', values: B }], vars: { half } })
    for (;;) {
      const i = (lo + hi) >> 1, j = half - i
      const Al = i > 0 ? A[i - 1] : -Infinity, Ar = i < A.length ? A[i] : Infinity
      const Bl = j > 0 ? B[j - 1] : -Infinity, Br = j < B.length ? B[j] : Infinity
      const ok = Al <= Br && Bl <= Ar
      const vars = { i, j, Aleft: fmt(Al), Aright: fmt(Ar), Bleft: fmt(Bl), Bright: fmt(Br) }
      push({ note: `Take ${i} from A and ${j} from B for the left half. Check: Aleft ${fmt(Al)} ≤ Bright ${fmt(Br)}? Bleft ${fmt(Bl)} ≤ Aright ${fmt(Ar)}?`, line: 14, arrays: [{ label: 'A (shaded = left half)', values: A, tones: split(A, i, Al > Br, false), pointers: { i } }, { label: 'B (shaded = left half)', values: B, tones: split(B, j, Bl > Ar, false), pointers: { j } }], vars })
      if (ok) {
        const med = total % 2 ? Math.min(Ar, Br) : (Math.max(Al, Bl) + Math.min(Ar, Br)) / 2
        push({ note: `Valid split! ${total % 2 ? `Odd total: the median is min(${fmt(Ar)}, ${fmt(Br)}) = ${med}.` : `Even total: (max(${fmt(Al)}, ${fmt(Bl)}) + min(${fmt(Ar)}, ${fmt(Br)})) / 2 = ${med}.`}`, line: total % 2 ? 16 : 17, arrays: [{ label: 'A', values: A, tones: split(A, i, false, true), pointers: { i } }, { label: 'B', values: B, tones: split(B, j, false, true), pointers: { j } }], vars: { result: med } })
        return frames
      }
      if (Al > Br) { hi = i - 1; push({ note: `Aleft ${fmt(Al)} > Bright ${fmt(Br)}: too much from A. hi = ${hi}.`, line: 19, arrays: [{ label: 'A', values: A, pointers: { i } }, { label: 'B', values: B, pointers: { j } }], vars }) }
      else { lo = i + 1; push({ note: `Bleft ${fmt(Bl)} > Aright ${fmt(Ar)}: too little from A. lo = ${lo}.`, line: 21, arrays: [{ label: 'A', values: A, pointers: { i } }, { label: 'B', values: B, pointers: { j } }], vars }) }
    }
  },
}
