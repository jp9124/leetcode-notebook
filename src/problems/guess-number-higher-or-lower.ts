import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const guessNumber: Problem = {
  id: 374,
  slug: 'guess-number-higher-or-lower',
  title: 'Guess Number Higher or Lower',
  difficulty: 'Easy',
  category: 'Binary Search',
  prompt: 'A number was picked from 1 to n. The API `guess(num)` returns −1 if num is higher than the pick, 1 if it is lower, and 0 if it is correct. Find the pick. (In the playground, set `pick` to choose the hidden number.)',
  intuition: 'This is binary search on the answer range [1, n]. Guess the middle. "Too high" rules out mid and everything above it, and "too low" rules out mid and everything below it. Each guess halves the range, so at most about log₂ n guesses are needed.',
  steps: ['lo = 1, hi = n.', 'mid = (lo + hi) // 2. Ask guess(mid).', '0: done. −1: hi = mid − 1. 1: lo = mid + 1.'],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['The sign convention trips people up: −1 means your guess is too HIGH.', 'In languages with fixed-width ints, use lo + (hi − lo) / 2. With n near 2³¹ − 1, lo + hi overflows.'],
  code: `def guessNumber(n):
    lo, hi = 1, n
    while lo <= hi:
        mid = (lo + hi) // 2
        res = guess(mid)
        if res == 0:
            return mid
        if res < 0:                    # mid is too high
            hi = mid - 1
        else:                          # mid is too low
            lo = mid + 1`,
  examples: [
    { label: 'n = 10', input: { n: 10, pick: 6 } },
    { label: 'n = 1', input: { n: 1, pick: 1 } },
    { label: 'n = 30', input: { n: 30, pick: 23 } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 1, 40), pick = integer(input, 'pick', 1, n)
    const { frames, push } = recorder()
    let lo = 1, hi = n
    const arr = (mid?: number, hit = false) => {
      const tones: Record<number, Tone> = {}
      for (let v = 1; v <= n; v++) tones[v - 1] = v < lo || v > hi ? 'muted' : 'default' as Tone
      if (mid !== undefined) tones[mid - 1] = hit ? 'found' : 'active'
      return { label: '1 … n', values: Array.from({ length: n }, (_, x) => x + 1), tones, pointers: { lo: lo - 1, hi: hi - 1, ...(mid !== undefined ? { mid: mid - 1 } : {}) } }
    }
    push({ note: `The answer is somewhere in [1, ${n}].`, line: 2, array: arr(), vars: { lo, hi } })
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2)
      const res = mid === pick ? 0 : mid > pick ? -1 : 1
      if (res === 0) { push({ note: `guess(${mid}) = 0. Found it.`, line: 7, array: arr(mid, true), vars: { lo, hi, mid, result: mid } }); return frames }
      if (res < 0) { push({ note: `guess(${mid}) = −1: ${mid} is too high, so drop ${mid} and everything above.`, line: 9, array: arr(mid), vars: { lo, hi, mid } }); hi = mid - 1 }
      else { push({ note: `guess(${mid}) = 1: ${mid} is too low, so drop ${mid} and everything below.`, line: 11, array: arr(mid), vars: { lo, hi, mid } }); lo = mid + 1 }
    }
    return frames
  },
}
