import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const twoSum: Problem = {
  id: 1,
  slug: 'two-sum',
  title: 'Two Sum',
  difficulty: 'Easy',
  category: 'Array',
  prompt: 'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Exactly one solution exists, and you may not use the same element twice.',
  intuition: 'For every number n, the partner we need is `target - n`. Checking every earlier element for it is O(n²). Instead, remember each value we have passed in a hash map (value → index), so "have I already seen my partner?" becomes an O(1) lookup.',
  steps: [
    'Create an empty dict `seen` that maps a value to the index where it appeared.',
    'Walk the array. For each number, compute `need = target - n`.',
    'If `need` is already in `seen`, its stored index and the current index are the answer.',
    'Otherwise record the current number, so later elements can pair with it.',
  ],
  time: 'O(n): one pass, each lookup O(1) on average',
  space: 'O(n): the map may hold every element',
  concepts: ['hash-map', 'enumerate'],
  pitfalls: [
    'Check before inserting. Otherwise, when target = 2·n, the number can pair with itself.',
    'Return indices, not values.',
  ],
  code: `def twoSum(nums, target):
    seen = {}  # value -> index
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return [seen[need], i]
        seen[n] = i
    return []`,
  examples: [
    { label: 'Classic', input: { nums: [2, 7, 11, 15], target: 9 } },
    { label: 'Answer at end', input: { nums: [3, 8, 1, 5, 4, 6], target: 10 } },
    { label: 'Duplicates', input: { nums: [3, 3], target: 6 } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 2)
    const target = Number(input.target)
    if (!Number.isFinite(target)) throw new Error('"target" must be a number')
    const { frames, push } = recorder()
    const seen: [string, number][] = []
    const map = (hot?: string) => ({ kind: 'map' as const, label: 'seen  (value → index)', entries: seen, hot })
    push({ note: `Start with an empty map. We want two numbers that sum to ${target}.`, line: 2, array: { values: nums }, aux: [map()], vars: { target } })
    for (let i = 0; i < nums.length; i++) {
      const n = nums[i]
      const need = target - n
      push({ note: `Look at nums[${i}] = ${n}.`, line: 3, array: { values: nums, tones: { [i]: 'active' }, pointers: { i } }, aux: [map()], vars: { target, i, n } })
      push({ note: `Its partner would be ${target} − ${n} = ${need}.`, line: 4, array: { values: nums, tones: { [i]: 'active' }, pointers: { i } }, aux: [map()], vars: { target, i, n, need } })
      const hit = seen.find(([k]) => k === String(need))
      if (hit) {
        push({ note: `${need} is in the map at index ${hit[1]}, so nums[${hit[1]}] + nums[${i}] = ${target}.`, line: 5, array: { values: nums, tones: { [hit[1]]: 'found', [i]: 'found' }, pointers: { i } }, aux: [map(String(need))], vars: { target, i, n, need } })
        push({ note: `Return [${hit[1]}, ${i}].`, line: 6, array: { values: nums, tones: { [hit[1]]: 'found', [i]: 'found' }, pointers: { i } }, aux: [map(String(need))], vars: { result: `[${hit[1]}, ${i}]` } })
        return frames
      }
      push({ note: `${need} hasn't been seen yet.`, line: 5, array: { values: nums, tones: { [i]: 'compare' }, pointers: { i } }, aux: [map()], vars: { target, i, n, need } })
      const existing = seen.findIndex(([k]) => k === String(n))
      if (existing >= 0) seen[existing][1] = i
      else seen.push([String(n), i])
      push({ note: `Remember ${n} → ${i} so a later number can pair with it.`, line: 7, array: { values: nums, tones: { [i]: 'muted' }, pointers: { i } }, aux: [map(String(n))], vars: { target, i, n, need } })
    }
    push({ note: 'No pair found.', line: 8, array: { values: nums }, aux: [map()], vars: { result: '[]' } })
    return frames
  },
}
