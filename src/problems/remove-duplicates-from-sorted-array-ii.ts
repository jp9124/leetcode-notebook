import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const removeDuplicatesII: Problem = {
  id: 80,
  slug: 'remove-duplicates-from-sorted-array-ii',
  title: 'Remove Duplicates from Sorted Array II',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: '`nums` is sorted. Remove duplicates in place so that each value appears at most twice, in the first k slots. Return k.',
  intuition: 'Use a write pointer k as before, but compare with the value two slots back. If x equals nums[k − 2], then nums[k − 2] and nums[k − 1] are both x already (the array is sorted), so a third copy would be too many. Otherwise x is safe to keep. The same pattern allows "at most m copies" by comparing with nums[k − m].',
  steps: ['k = 0.', 'For each x: if k < 2 or x != nums[k − 2], write it at k and k += 1.', 'Return k.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['Compare with the written prefix (nums[k − 2]), not the original nums[i − 2]. Earlier writes may already have changed it.'],
  code: `def removeDuplicates(nums):
    k = 0
    for x in nums:
        if k < 2 or x != nums[k - 2]:  # at most two copies of any value
            nums[k] = x
            k += 1
    return k`,
  examples: [
    { label: 'Short', input: { nums: [1, 1, 1, 2, 2, 3] } },
    { label: 'Longer', input: { nums: [0, 0, 1, 1, 1, 1, 2, 3, 3] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    if (nums.some((v, i) => i && v < nums[i - 1])) throw new Error('"nums" must be sorted')
    const { frames, push } = recorder()
    let k = 0
    const snap = (note: string, line: number, r: number, skip?: boolean) => {
      const tones: Record<number, Tone> = {}
      for (let x = 0; x < k; x++) tones[x] = 'found'
      if (k >= 2 && r >= 0) tones[k - 2] = 'compare'
      if (r >= 0) tones[r] = skip ? 'bad' : 'active'
      push({ note, line, array: { values: nums, tones, pointers: { k, ...(r >= 0 ? { read: r } : {}) } }, vars: { k } })
    }
    snap('Keep each value at most twice. Compare with the value two slots behind the write pointer.', 2, -1)
    nums.forEach((x, r) => {
      if (k < 2 || x !== nums[k - 2]) {
        const why = k < 2 ? 'The first two values are always kept.' : `${x} ≠ nums[k − 2] = ${nums[k - 2]}, so keep it.`
        nums[k] = x; k++
        snap(why, 6, r)
      } else snap(`${x} == nums[k − 2]: two copies are already kept, so skip it.`, 4, r, true)
    })
    snap(`${k} values kept.`, 7, -1)
    frames[frames.length - 1].vars = { k, result: k }
    return frames
  },
}
