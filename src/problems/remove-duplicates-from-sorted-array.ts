import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const removeDuplicates: Problem = {
  id: 26,
  slug: 'remove-duplicates-from-sorted-array',
  title: 'Remove Duplicates from Sorted Array',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: '`nums` is sorted. Remove the duplicates in place so that each unique value appears once, in the first k slots. Return k.',
  intuition: 'Because the array is sorted, equal values sit next to each other. A value is new exactly when it differs from the last value kept, nums[k − 1]. Walk a read pointer forward and copy each new value to the write position k.',
  steps: ['k = 1, since the first value is always kept.', 'For i from 1: if nums[i] != nums[k − 1], write nums[k] = nums[i] and k += 1.', 'Return k.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['Compare with the last kept value (nums[k − 1]), not with nums[i − 1]. Both work here, but only the first generalises to "at most two copies".'],
  code: `def removeDuplicates(nums):
    k = 1                              # nums[:k] holds the unique values so far
    for i in range(1, len(nums)):
        if nums[i] != nums[k - 1]:
            nums[k] = nums[i]
            k += 1
    return k`,
  examples: [
    { label: 'Short', input: { nums: [1, 1, 2] } },
    { label: 'Longer', input: { nums: [0, 0, 1, 1, 1, 2, 2, 3, 3, 4] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    if (nums.some((v, i) => i && v < nums[i - 1])) throw new Error('"nums" must be sorted')
    const { frames, push } = recorder()
    let k = 1
    const snap = (note: string, line: number, r: number, dup?: boolean) => {
      const tones: Record<number, Tone> = {}
      for (let x = 0; x < k; x++) tones[x] = 'found'
      if (r > 0) tones[r] = dup ? 'muted' : 'active'
      push({ note, line, array: { values: nums, tones, pointers: { k, ...(r > 0 ? { i: r } : {}) } }, vars: { k } })
    }
    snap(`The first value, ${nums[0]}, is always kept.`, 2, 0)
    for (let i = 1; i < nums.length; i++) {
      if (nums[i] !== nums[k - 1]) { nums[k] = nums[i]; k++; snap(`${nums[i]} differs from the last kept value, so write it to slot ${k - 1}.`, 6, i) }
      else snap(`${nums[i]} repeats the last kept value: skip it.`, 4, i, true)
    }
    snap(`${k} unique values.`, 7, 0)
    frames[frames.length - 1].vars = { k, result: k }
    return frames
  },
}
