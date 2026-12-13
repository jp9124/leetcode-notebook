import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const longestConsecutive: Problem = {
  id: 128,
  slug: 'longest-consecutive-sequence',
  title: 'Longest Consecutive Sequence',
  difficulty: 'Medium',
  category: 'Graph',
  prompt: 'Given an unsorted array `nums`, return the length of the longest run of consecutive integers (e.g. 1, 2, 3, 4), in O(n) time.',
  intuition: 'Sorting would be O(n log n). Instead, put everything in a set. Only start counting at a number n that begins a run, i.e. n − 1 is not in the set. From there, count upwards while n+1, n+2, … exist. Each number is counted by exactly one run, so the total work is O(n).',
  steps: [
    'Make a set of the numbers.',
    'For each n: skip it if n − 1 exists (it is in the middle of a run).',
    'Otherwise walk n, n+1, n+2, … while they are in the set, and record the length.',
  ],
  time: 'O(n): every number is visited at most twice',
  space: 'O(n)',
  concepts: ['hash-set', 'min-max'],
  pitfalls: ['Without the "n − 1 not in s" check, every element walks its own run, which is O(n²) in the worst case.', 'Iterate over the set, not the list, so duplicates don\'t repeat work.'],
  code: `def longestConsecutive(nums):
    s = set(nums)
    best = 0
    for n in s:
        if n - 1 not in s:          # n starts a run
            length = 1
            while n + length in s:
                length += 1
            best = max(best, length)
    return best`,
  examples: [
    { label: 'Classic', input: { nums: [100, 4, 200, 1, 3, 2] } },
    { label: 'Two runs', input: { nums: [9, 1, 4, 7, 3, 2, 8, 6, 0, 5, 12] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    const uniq = [...new Set(nums)]
    const s = new Set(uniq)
    const sorted = [...uniq].sort((a, b) => a - b)
    const { frames, push } = recorder()
    let best = 0
    const done: Record<number, Tone> = {}
    const at = (v: number) => sorted.indexOf(v)
    const snap = (note: string, line: number, tones: Record<number, Tone> = {}, vars: Record<string, any> = {}) =>
      push({ note, line, array: { label: 'the set, drawn in sorted order for clarity', values: sorted, tones: { ...done, ...tones } }, vars: { best, ...vars } })
    snap('Put every number in a set.', 2)
    for (const n of uniq) {
      if (s.has(n - 1)) { snap(`${n}: ${n - 1} exists, so ${n} is mid-run. Skip it.`, 5, { [at(n)]: 'muted' }, { n }); continue }
      let len = 1
      const run: Record<number, Tone> = { [at(n)]: 'active' }
      snap(`${n}: ${n - 1} is absent, so ${n} starts a run. Count upwards.`, 6, run, { n, length: len })
      while (s.has(n + len)) {
        run[at(n + len)] = 'compare'
        len++
        snap(`${n + len - 1} is in the set. length = ${len}.`, 8, run, { n, length: len })
      }
      if (len > best) { best = len; Object.keys(done).forEach((k) => delete done[+k]); for (let k = 0; k < len; k++) done[at(n + k)] = 'found' }
      snap(`Run from ${n} has length ${len}. best = ${best}.`, 9, {}, { n, length: len })
    }
    snap(`Longest run: ${best}.`, 10)
    frames[frames.length - 1].vars = { result: best }
    return frames
  },
}
