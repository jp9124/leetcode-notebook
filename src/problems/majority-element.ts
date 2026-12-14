import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const majorityElement: Problem = {
  id: 169,
  slug: 'majority-element',
  title: 'Majority Element',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Return the element that appears more than ⌊n / 2⌋ times. It is guaranteed to exist.',
  intuition: 'This is Boyer–Moore voting. Pair each copy of the majority with one non-majority value and cancel them. Because the majority makes up more than half, some of its copies are left over. In code: keep a candidate and a count. A match adds a vote, a mismatch cancels one, and when the count hits 0 the next value becomes the candidate.',
  steps: ['candidate = None, count = 0.', 'For each x: if count == 0, x becomes the candidate. Then add 1 if x matches the candidate, or subtract 1 if not.', 'Return the candidate.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['counter', 'greedy'],
  pitfalls: ['If a majority isn\'t guaranteed, a second pass must check that the candidate really appears more than n/2 times.', 'A Counter works too, but it uses O(n) space.'],
  code: `def majorityElement(nums):
    candidate, count = None, 0
    for x in nums:
        if count == 0:
            candidate = x              # previous candidate cancelled out
        count += 1 if x == candidate else -1
    return candidate`,
  examples: [
    { label: 'Short', input: { nums: [3, 2, 3] } },
    { label: 'Cancelling', input: { nums: [2, 2, 1, 1, 1, 2, 2] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 15)
    const cnt = new Map<number, number>(); nums.forEach((x) => cnt.set(x, (cnt.get(x) ?? 0) + 1))
    if (![...cnt.values()].some((c) => c > nums.length / 2)) throw new Error('some value must appear more than n / 2 times')
    const { frames, push } = recorder()
    let cand: number | null = null, count = 0
    const snap = (note: string, line: number, i: number, tone: Tone) => push({ note, line, array: { values: nums, tones: { ...Object.fromEntries(nums.map((_, x) => [x, x < i ? 'muted' : 'default'])), [i]: tone }, pointers: { i } }, vars: { candidate: cand === null ? 'None' : cand, count } })
    nums.forEach((x, i) => {
      if (count === 0) { cand = x; snap(`count is 0, so ${x} becomes the candidate.`, 5, i, 'compare') }
      if (x === cand) { count++; snap(`${x} matches the candidate: count = ${count}.`, 6, i, 'found') }
      else { count--; snap(`${x} ≠ ${cand}: it cancels one vote. count = ${count}.`, 6, i, 'bad') }
    })
    push({ note: `The majority is ${cand}.`, line: 7, array: { values: nums, tones: Object.fromEntries(nums.map((v, x) => [x, v === cand ? 'found' : 'muted'])) }, vars: { candidate: cand!, count, result: cand! } })
    return frames
  },
}
