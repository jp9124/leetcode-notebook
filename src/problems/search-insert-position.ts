import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const searchInsert: Problem = {
  id: 35,
  slug: 'search-insert-position',
  title: 'Search Insert Position',
  difficulty: 'Easy',
  category: 'Binary Search',
  prompt: 'Given a sorted array of distinct integers, return the index of `target`, or the index where it would be inserted to keep the array sorted. Use O(log n) time.',
  intuition: 'Both answers are the same index: the first position whose value is ≥ target, known as the lower bound. Binary search over [0, n] for it. If nums[mid] < target, the answer is to the right of mid. Otherwise mid itself might be the answer, so keep it with hi = mid.',
  steps: ['lo = 0, hi = n (the target may go after every element).', 'mid = (lo + hi) // 2. If nums[mid] < target, lo = mid + 1. Otherwise hi = mid.', 'Return lo.'],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['Start hi at n, not n − 1, so "insert at the end" is possible.', 'This is `bisect_left` / `std::lower_bound`.'],
  code: `def searchInsert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo                          # first index with nums[i] >= target`,
  examples: [
    { label: 'Found', input: { nums: [1, 3, 5, 6], target: 5 } },
    { label: 'Insert', input: { nums: [1, 3, 5, 6], target: 2 } },
    { label: 'At the end', input: { nums: [1, 3, 5, 6], target: 7 } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14), target = integer(input, 'target', -10000, 10000)
    if (nums.some((v, i) => i && v <= nums[i - 1])) throw new Error('"nums" must be strictly increasing')
    const { frames, push } = recorder()
    let lo = 0, hi = nums.length
    const arr = (mid?: number) => {
      const tones: Record<number, Tone> = {}
      nums.forEach((_, x) => { tones[x] = x < lo || x >= hi ? 'muted' : 'default' as Tone })
      if (mid !== undefined) tones[mid] = 'active'
      return { values: nums, tones, pointers: { lo, ...(hi < nums.length ? { hi } : {}), ...(mid !== undefined ? { mid } : {}) } }
    }
    push({ note: `Look for the first index whose value is ≥ ${target}.`, line: 2, array: arr(), vars: { lo, hi } })
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (nums[mid] < target) { push({ note: `${nums[mid]} < ${target}: look right of mid.`, line: 6, array: arr(mid), vars: { lo, hi, mid } }); lo = mid + 1 }
      else { push({ note: `${nums[mid]} ≥ ${target}: mid might be the answer, so set hi = mid.`, line: 8, array: arr(mid), vars: { lo, hi, mid } }); hi = mid }
    }
    push({ note: lo < nums.length && nums[lo] === target ? `Found ${target} at ${lo}.` : `${target} would be inserted at index ${lo}.`, line: 9, array: { values: nums, tones: lo < nums.length ? { [lo]: 'found' } : {}, pointers: lo < nums.length ? { lo } : {} }, vars: { result: lo } })
    return frames
  },
}
