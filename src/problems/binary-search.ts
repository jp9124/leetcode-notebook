import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const binarySearch: Problem = {
  id: 704,
  slug: 'binary-search',
  title: 'Binary Search',
  difficulty: 'Easy',
  category: 'Binary Search',
  prompt: 'Given a sorted array `nums` and a `target`, return its index, or −1 if it is absent, in O(log n).',
  intuition: 'Look at the middle. If it is the target, done. If the target is larger, it can only be in the right half; if smaller, only in the left half. Each look halves the search space, so about 20 steps cover a million elements.',
  steps: ['lo = 0, hi = n − 1.', 'mid = (lo + hi) // 2. Compare nums[mid] with the target.', 'Too small → lo = mid + 1. Too big → hi = mid − 1.', 'lo > hi → not found.'],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['Use `while lo <= hi`. With <, a one-element range is never checked.', 'In languages with fixed-size ints, (lo + hi) can overflow. Use lo + (hi − lo) // 2.'],
  code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
  examples: [{ label: 'Found', input: { nums: [-1, 0, 3, 5, 9, 12], target: 9 } }, { label: 'Missing', input: { nums: [-1, 0, 3, 5, 9, 12], target: 2 } }, { label: 'Long', input: { nums: [1, 4, 7, 9, 13, 18, 22, 25, 31, 40, 44, 52, 60], target: 13 } }],
  visualize(input) {
    const a = numArray(input, 'nums')
    const target = Number(input.target)
    if (a.some((x, i) => i && x <= a[i - 1])) throw new Error('nums must be strictly increasing')
    const { frames, push } = recorder()
    let lo = 0, hi = a.length - 1
    const arr = (mid?: number, t: Tone = 'active') => ({ values: a, window: lo <= hi ? [lo, hi] as [number, number] : undefined, pointers: { lo, hi, ...(mid !== undefined ? { mid } : {}) }, tones: { ...Object.fromEntries(a.map((_, k) => [k, k < lo || k > hi ? 'muted' : undefined]).filter(([, v]) => v)), ...(mid !== undefined ? { [mid]: t } : {}) } })
    push({ note: `Search for ${target}.`, line: 2, array: arr() })
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      if (a[mid] === target) { push({ note: `nums[${mid}] = ${target}. Found!`, line: 6, array: arr(mid, 'found'), vars: { result: mid } }); return frames }
      if (a[mid] < target) { push({ note: `nums[${mid}] = ${a[mid]} < ${target}: discard the left half.`, line: 8, array: arr(mid, 'compare') }); lo = mid + 1 }
      else { push({ note: `nums[${mid}] = ${a[mid]} > ${target}: discard the right half.`, line: 10, array: arr(mid, 'compare') }); hi = mid - 1 }
    }
    push({ note: `The range is empty: ${target} is not present.`, line: 11, array: arr(), vars: { result: -1 } })
    return frames
  },
}
