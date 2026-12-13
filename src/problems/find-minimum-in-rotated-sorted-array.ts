import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const findMin: Problem = {
  id: 153,
  slug: 'find-minimum-in-rotated-sorted-array',
  title: 'Find Minimum in Rotated Sorted Array',
  difficulty: 'Medium',
  category: 'Array',
  prompt: 'A sorted array of unique values was rotated an unknown number of times (e.g. [0,1,2,4,5,6,7] → [4,5,6,7,0,1,2]). Find the minimum in O(log n).',
  intuition: 'Compare the middle element with the right end. If nums[mid] > nums[hi], the drop (where the minimum sits) must be to the right of mid. Otherwise mid..hi is sorted, so the minimum is at mid or to its left.',
  steps: [
    'lo = 0, hi = n − 1.',
    'mid = (lo + hi) // 2.',
    'nums[mid] > nums[hi] → lo = mid + 1 (mid can\'t be the min).',
    'Otherwise → hi = mid (mid might be the min).',
    'When lo == hi, that\'s the minimum.',
  ],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['Compare against nums[hi], not nums[lo]. With nums[lo], an array that isn\'t rotated sends the search the wrong way.', 'Use hi = mid (not mid − 1), because mid could be the answer.'],
  code: `def findMin(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
  examples: [
    { label: 'Rotated', input: { nums: [4, 5, 6, 7, 0, 1, 2] } },
    { label: 'Not rotated', input: { nums: [11, 13, 15, 17] } },
    { label: 'Long', input: { nums: [15, 18, 22, 27, 30, 2, 5, 8, 9, 12] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums')
    if (new Set(nums).size !== nums.length) throw new Error('values must be unique')
    const { frames, push } = recorder()
    let lo = 0, hi = nums.length - 1
    const arr = (mid?: number, midTone: any = 'active') => {
      const tones: Record<number, any> = {}
      nums.forEach((_, k) => { if (k < lo || k > hi) tones[k] = 'muted' })
      if (mid !== undefined) tones[mid] = midTone
      return { values: nums, tones, window: [lo, hi] as [number, number], pointers: { lo, hi, ...(mid !== undefined ? { mid } : {}) } }
    }
    push({ note: 'Search the whole array.', line: 2, array: arr(), vars: { lo, hi } })
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      push({ note: `mid = (${lo} + ${hi}) // 2 = ${mid}. Compare nums[mid] = ${nums[mid]} with nums[hi] = ${nums[hi]}.`, line: 4, array: arr(mid), vars: { lo, hi, mid } })
      if (nums[mid] > nums[hi]) {
        push({ note: `${nums[mid]} > ${nums[hi]}: the drop is right of mid.`, line: 5, array: arr(mid, 'bad'), vars: { lo, hi, mid } })
        lo = mid + 1
        push({ note: `lo = ${lo}.`, line: 6, array: arr(), vars: { lo, hi } })
      } else {
        push({ note: `${nums[mid]} ≤ ${nums[hi]}: mid..hi is sorted, so the min is at mid or left of it.`, line: 7, array: arr(mid, 'compare'), vars: { lo, hi, mid } })
        hi = mid
        push({ note: `hi = ${hi}.`, line: 8, array: arr(), vars: { lo, hi } })
      }
    }
    push({ note: `lo == hi: the minimum is ${nums[lo]}.`, line: 9, array: { ...arr(lo, 'found') }, vars: { result: nums[lo] } })
    return frames
  },
}
