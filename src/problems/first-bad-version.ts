import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const firstBadVersion: Problem = {
  id: 278,
  slug: 'first-bad-version',
  title: 'First Bad Version',
  difficulty: 'Easy',
  category: 'Binary Search',
  prompt: 'Versions 1…n were released and every version after a bad one is also bad. Using the API `isBadVersion(v)` as few times as possible, find the first bad version. (In the playground, `bad` sets the hidden answer.)',
  intuition: 'The versions look like good, good, …, good, bad, bad, …, so isBadVersion is a monotone predicate. Binary search for the first true. A bad mid could itself be the first bad version, so keep it with hi = mid. A good mid rules itself out, so lo = mid + 1.',
  steps: ['lo = 1, hi = n.', 'mid = (lo + hi) // 2. If bad: hi = mid. Otherwise lo = mid + 1.', 'When lo == hi, that is the first bad version.'],
  time: 'O(log n) API calls',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['With n near 2³¹, lo + hi overflows a 32-bit int. Use lo + (hi − lo) / 2.', 'Don\'t write hi = mid − 1 on a bad result, because mid might be the answer.'],
  code: `def firstBadVersion(n):
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        if isBadVersion(mid):
            hi = mid                   # mid might be the first bad one
        else:
            lo = mid + 1
    return lo`,
  examples: [
    { label: 'n = 5', input: { n: 5, bad: 4 } },
    { label: 'n = 20', input: { n: 20, bad: 13 } },
    { label: 'n = 1', input: { n: 1, bad: 1 } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 1, 40), bad = integer(input, 'bad', 1, n)
    const { frames, push } = recorder()
    let lo = 1, hi = n
    const known: Record<number, Tone> = {}
    const arr = (mid?: number) => {
      const tones: Record<number, Tone> = {}
      for (let v = 1; v <= n; v++) tones[v - 1] = known[v - 1] ?? (v < lo || v > hi ? 'muted' : 'default' as Tone)
      if (mid !== undefined) tones[mid - 1] = 'active'
      return { label: 'versions', values: Array.from({ length: n }, (_, x) => x + 1), tones, pointers: { lo: lo - 1, hi: hi - 1, ...(mid !== undefined ? { mid: mid - 1 } : {}) } }
    }
    push({ note: `The first bad version is somewhere in [1, ${n}].`, line: 2, array: arr() })
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (mid >= bad) { for (let v = mid; v <= n; v++) known[v - 1] = 'bad'; push({ note: `Version ${mid} is bad, so the first bad version is ${mid} or earlier.`, line: 6, array: arr(mid), vars: { lo, hi, mid } }); hi = mid }
      else { for (let v = 1; v <= mid; v++) known[v - 1] = 'found'; push({ note: `Version ${mid} is good, so the first bad version comes after it.`, line: 8, array: arr(mid), vars: { lo, hi, mid } }); lo = mid + 1 }
    }
    push({ note: `lo == hi == ${lo}: the first bad version.`, line: 9, array: arr(), vars: { result: lo } })
    return frames
  },
}
