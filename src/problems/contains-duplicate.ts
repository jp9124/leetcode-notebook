import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const containsDuplicate: Problem = {
  id: 217,
  slug: 'contains-duplicate',
  title: 'Contains Duplicate',
  difficulty: 'Easy',
  category: 'Array',
  prompt: 'Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every element is distinct.',
  intuition: 'We only need to know whether we have met a value before, not where. A set answers "have I seen this?" in O(1), so a single pass is enough.',
  steps: [
    'Start with an empty set.',
    'For each number: if it is already in the set, we found a duplicate, so return True.',
    'Otherwise add it and continue.',
    'Reaching the end means every value was unique.',
  ],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['hash-set'],
  pitfalls: ['Sorting and comparing neighbours also works, in O(n log n) time and O(1) extra space. That is worth mentioning in an interview.'],
  code: `def containsDuplicate(nums):
    seen = set()
    for n in nums:
        if n in seen:
            return True
        seen.add(n)
    return False`,
  examples: [
    { label: 'Has duplicate', input: { nums: [1, 2, 3, 1] } },
    { label: 'All unique', input: { nums: [4, 9, 2, 7, 5] } },
    { label: 'Late duplicate', input: { nums: [5, 1, 8, 3, 9, 2, 8] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums')
    const { frames, push } = recorder()
    const seen: number[] = []
    const set = (hot?: number) => ({ kind: 'set' as const, label: 'seen', items: seen, hot })
    push({ note: 'Create an empty set.', line: 2, array: { values: nums }, aux: [set()] })
    for (let i = 0; i < nums.length; i++) {
      const n = nums[i]
      push({ note: `Next value: ${n}.`, line: 3, array: { values: nums, tones: { [i]: 'active' }, pointers: { n: i } }, aux: [set()], vars: { n } })
      if (seen.includes(n)) {
        const first = nums.indexOf(n)
        push({ note: `${n} is already in the set. Duplicate found!`, line: 4, array: { values: nums, tones: { [first]: 'found', [i]: 'found' }, pointers: { n: i } }, aux: [set(n)], vars: { n } })
        push({ note: 'Return True.', line: 5, array: { values: nums, tones: { [first]: 'found', [i]: 'found' } }, aux: [set(n)], vars: { result: 'True' } })
        return frames
      }
      push({ note: `${n} is not in the set yet.`, line: 4, array: { values: nums, tones: { [i]: 'compare' }, pointers: { n: i } }, aux: [set()], vars: { n } })
      seen.push(n)
      push({ note: `Add ${n} to the set.`, line: 6, array: { values: nums, tones: { [i]: 'muted' }, pointers: { n: i } }, aux: [set(n)], vars: { n } })
    }
    push({ note: 'Finished the loop with no repeats. Return False.', line: 7, array: { values: nums }, aux: [set()], vars: { result: 'False' } })
    return frames
  },
}
