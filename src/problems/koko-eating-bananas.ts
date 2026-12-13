import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const minEatingSpeed: Problem = {
  id: 875,
  slug: 'koko-eating-bananas',
  title: 'Koko Eating Bananas',
  difficulty: 'Medium',
  category: 'Binary Search',
  prompt: 'Koko has `piles` of bananas and `h` hours. Each hour she picks one pile and eats up to k bananas from it. Return the smallest whole-number speed k that lets her finish in time.',
  intuition: 'If speed k is fast enough, any faster speed is too. That yes/no boundary is exactly what binary search finds, searching over speeds 1..max(piles) rather than over an array. To test a speed, add up ceil(p / k) hours over all the piles.',
  steps: ['lo = 1, hi = max(piles) (eating the biggest pile in one hour is always enough).', 'k = mid. Compute the hours needed at that speed.', 'Hours ≤ h → k works; try slower (hi = k). Otherwise lo = k + 1.'],
  time: 'O(n log max(piles))',
  space: 'O(1)',
  concepts: ['binary-search-answer', 'binary-search'],
  pitfalls: ['Use ceil: a pile of 7 at speed 3 takes 3 hours, not 2.33.', 'Keep hi = k (not k − 1) when k works, because k might be the answer.'],
  code: `import math

def minEatingSpeed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        k = (lo + hi) // 2
        hours = sum(math.ceil(p / k) for p in piles)
        if hours <= h:
            hi = k              # fast enough; try slower
        else:
            lo = k + 1          # too slow
    return lo`,
  examples: [{ label: 'Classic', input: { piles: [3, 6, 7, 11], h: 8 } }, { label: 'Tight', input: { piles: [30, 11, 23, 4, 20], h: 5 } }, { label: 'Loose', input: { piles: [30, 11, 23, 4, 20], h: 6 } }],
  visualize(input) {
    const piles = numArray(input, 'piles', 1, 8)
    if (piles.some((p) => !Number.isInteger(p) || p < 1)) throw new Error('piles must be positive integers')
    const h = integer(input, 'h', piles.length, 1e9)
    const { frames, push } = recorder()
    let lo = 1, hi = Math.max(...piles)
    push({ note: `Possible speeds: ${lo} to ${hi} bananas per hour.`, line: 4, array: { values: piles, bars: true }, vars: { lo, hi, h } })
    while (lo < hi) {
      const k = (lo + hi) >> 1
      const per = piles.map((p) => Math.ceil(p / k))
      const hours = per.reduce((a, b) => a + b, 0)
      push({ note: `At speed ${k}, each pile takes [${per.join(', ')}] hours: ${hours} in total.`, line: 7, array: { values: piles, bars: true }, aux: [{ kind: 'row', label: `hours per pile at k = ${k}`, values: per }], vars: { lo, hi, k, hours, h } })
      if (hours <= h) { hi = k; push({ note: `${hours} ≤ ${h}: speed ${k} is fast enough. Try slower: hi = ${k}.`, line: 9, array: { values: piles, bars: true, tones: Object.fromEntries(piles.map((_, i) => [i, 'found'])) }, vars: { lo, hi, h } }) }
      else { lo = k + 1; push({ note: `${hours} > ${h}: too slow. lo = ${lo}.`, line: 11, array: { values: piles, bars: true, tones: Object.fromEntries(piles.map((_, i) => [i, 'bad'])) }, vars: { lo, hi, h } }) }
    }
    push({ note: `The minimum speed is ${lo}.`, line: 12, array: { values: piles, bars: true }, vars: { result: lo } })
    return frames
  },
}
