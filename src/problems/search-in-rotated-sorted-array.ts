import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const searchRotated: Problem = {
  id: 33,
  slug: 'search-in-rotated-sorted-array',
  title: 'Search in Rotated Sorted Array',
  difficulty: 'Medium',
  category: 'Array',
  prompt: 'A sorted array of unique values has been rotated at some pivot. Return the index of `target`, or −1 if it isn\'t there, in O(log n).',
  intuition: 'Cut the range at mid and at least one half is properly sorted. You can tell which by comparing nums[lo] with nums[mid]. For the sorted half, a simple range check says whether the target is inside it. If it is, search there; if not, it must be in the other half.',
  steps: [
    'Standard binary search loop on [lo, hi].',
    'If nums[mid] is the target, done.',
    'nums[lo] ≤ nums[mid] → the left half is sorted. Is the target in [nums[lo], nums[mid])? Go left, else right.',
    'Otherwise the right half is sorted. Is the target in (nums[mid], nums[hi]]? Go right, else left.',
  ],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: [
    'Use ≤ in nums[lo] <= nums[mid]: when lo == mid, the "left half" is a single element and counts as sorted.',
    'Get the inclusive/exclusive ends of the range checks right. The target can\'t equal nums[mid] at that point.',
  ],
  code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:          # left half sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                              # right half sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
  examples: [
    { label: 'Found right', input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 } },
    { label: 'Found left', input: { nums: [6, 7, 8, 9, 1, 2, 3, 4, 5], target: 8 } },
    { label: 'Missing', input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 3 } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums')
    const target = Number(input.target)
    if (!Number.isFinite(target)) throw new Error('"target" must be a number')
    if (new Set(nums).size !== nums.length) throw new Error('values must be unique')
    const { frames, push } = recorder()
    let lo = 0, hi = nums.length - 1
    const arr = (mid?: number, extra: Record<number, Tone> = {}) => {
      const tones: Record<number, Tone> = {}
      nums.forEach((_, k) => { if (k < lo || k > hi) tones[k] = 'muted' })
      return { values: nums, tones: { ...tones, ...extra }, window: lo <= hi ? [lo, hi] as [number, number] : undefined, pointers: { lo, hi, ...(mid !== undefined ? { mid } : {}) } }
    }
    const range = (a: number, b: number) => Object.fromEntries(Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => [a + k, 'compare' as Tone]))
    push({ note: `Looking for ${target}.`, line: 2, array: arr(), vars: { target } })
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      push({ note: `mid = ${mid}, nums[mid] = ${nums[mid]}.`, line: 4, array: arr(mid, { [mid]: 'active' }), vars: { target, lo, hi, mid } })
      if (nums[mid] === target) {
        push({ note: `Found ${target} at index ${mid}.`, line: 6, array: arr(mid, { [mid]: 'found' }), vars: { result: mid } })
        return frames
      }
      if (nums[lo] <= nums[mid]) {
        push({ note: `nums[lo] = ${nums[lo]} ≤ ${nums[mid]}, so the left half [${lo}..${mid}] is sorted.`, line: 7, array: arr(mid, { ...range(lo, mid), [mid]: 'active' }), vars: { target, lo, hi, mid } })
        if (nums[lo] <= target && target < nums[mid]) { hi = mid - 1; push({ note: `${target} is within [${nums[lo]}, ${nums[mid]}): search left. hi = ${hi}.`, line: 9, array: arr(), vars: { target, lo, hi } }) }
        else { lo = mid + 1; push({ note: `${target} isn't in that sorted range, so it must be to the right. lo = ${lo}.`, line: 11, array: arr(), vars: { target, lo, hi } }) }
      } else {
        push({ note: `nums[lo] = ${nums[lo]} > ${nums[mid]}: the rotation is on the left, so the right half [${mid}..${hi}] is sorted.`, line: 12, array: arr(mid, { ...range(mid, hi), [mid]: 'active' }), vars: { target, lo, hi, mid } })
        if (nums[mid] < target && target <= nums[hi]) { lo = mid + 1; push({ note: `${target} is within (${nums[mid]}, ${nums[hi]}]: search right. lo = ${lo}.`, line: 14, array: arr(), vars: { target, lo, hi } }) }
        else { hi = mid - 1; push({ note: `${target} isn't in that sorted range, so search left. hi = ${hi}.`, line: 16, array: arr(), vars: { target, lo, hi } }) }
      }
    }
    push({ note: `The range is empty: ${target} is not in the array.`, line: 17, array: { values: nums, tones: Object.fromEntries(nums.map((_, i) => [i, 'muted' as Tone])) }, vars: { result: -1 } })
    return frames
  },
}
