import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const mySqrt: Problem = {
  id: 69,
  slug: 'sqrtx',
  title: 'Sqrt(x)',
  difficulty: 'Easy',
  category: 'Math',
  prompt: 'Return ⌊√x⌋ for a non-negative integer x, without using a built-in power or square root function.',
  intuition: 'Binary search on the answer. The predicate mid² ≤ x is true up to ⌊√x⌋ and false after it, so search for the last value where it\'s true. With lo = mid on success, round mid up so that the range always shrinks. Otherwise lo = mid could loop forever when hi = lo + 1.',
  steps: ['lo = 0, hi = x.', 'mid = (lo + hi + 1) // 2. If mid² ≤ x, lo = mid. Otherwise hi = mid − 1.', 'When lo == hi, that is ⌊√x⌋.'],
  time: 'O(log x)',
  space: 'O(1)',
  concepts: ['binary-search-answer', 'binary-search'],
  pitfalls: ['Searching for the last true value needs mid rounded up.', 'In fixed-width languages, mid × mid overflows `int`. Use a 64-bit type or compare mid ≤ x / mid.'],
  code: `def mySqrt(x):
    lo, hi = 0, x
    while lo < hi:
        mid = (lo + hi + 1) // 2       # round up so lo = mid always makes progress
        if mid * mid <= x:
            lo = mid
        else:
            hi = mid - 1
    return lo`,
  examples: [
    { label: '√8', input: { x: 8 } },
    { label: '√49', input: { x: 49 } },
    { label: 'Large', input: { x: 2147395599 } },
  ],
  visualize(input) {
    const x = integer(input, 'x', 0, 2147483647)
    const { frames, push } = recorder()
    let lo = 0, hi = x
    push({ note: `Find the largest m with m² ≤ ${x}, searching [0, ${x}].`, line: 2, vars: { lo, hi } })
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2)
      if (mid * mid <= x) { push({ note: `${mid}² = ${mid * mid} ≤ ${x}, so the answer is at least ${mid}.`, line: 6, vars: { lo, hi, mid } }); lo = mid }
      else { push({ note: `${mid}² = ${mid * mid} > ${x}, so the answer is below ${mid}.`, line: 8, vars: { lo, hi, mid } }); hi = mid - 1 }
    }
    push({ note: `⌊√${x}⌋ = ${lo}.`, line: 9, vars: { lo, hi, result: lo } })
    return frames
  },
}
