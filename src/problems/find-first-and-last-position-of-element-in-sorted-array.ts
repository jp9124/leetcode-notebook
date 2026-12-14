import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const searchRange: Problem = {
  id: 34,
  slug: 'find-first-and-last-position-of-element-in-sorted-array',
  title: 'Find First and Last Position of Element in Sorted Array',
  difficulty: 'Medium',
  category: 'Binary Search',
  prompt: 'Return the first and last index of `target` in the sorted array `nums`, or [−1, −1] if it doesn\'t occur. Use O(log n) time.',
  intuition: 'One lower-bound search answers both questions. lower(target) is the first index whose value is ≥ target, so if target is present, that is where its run starts. The run ends just before the first value ≥ target + 1, so the end is lower(target + 1) − 1. Reusing one well-tested search avoids two slightly different binary searches.',
  steps: ['start = lower(target). If it\'s past the end or nums[start] != target, return [−1, −1].', 'end = lower(target + 1) − 1.', 'Return [start, end].'],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['binary-search'],
  pitfalls: ['Finding one copy and scanning outwards is O(n) when the whole array equals the target.', 'For integers, target + 1 is the next possible value, so lower(target + 1) is the same as upper_bound(target).'],
  code: `def searchRange(nums, target):
    def lower(t):                      # first index with nums[i] >= t
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < t:
                lo = mid + 1
            else:
                hi = mid
        return lo
    start = lower(target)
    if start == len(nums) or nums[start] != target:
        return [-1, -1]
    return [start, lower(target + 1) - 1]`,
  examples: [
    { label: 'Found', input: { nums: [5, 7, 7, 8, 8, 10], target: 8 } },
    { label: 'Missing', input: { nums: [5, 7, 7, 8, 8, 10], target: 6 } },
    { label: 'Empty', input: { nums: [], target: 0 } },
  ],
  visualize(input) {
    const nums = input?.nums
    if (!Array.isArray(nums) || nums.length > 14 || !nums.every(Number.isInteger)) throw new Error('"nums" must be up to 14 integers')
    if (nums.some((v: number, i: number) => i && v < nums[i - 1])) throw new Error('"nums" must be sorted')
    const target = integer(input, 'target', -10000, 10000)
    const { frames, push } = recorder()
    const found: Record<number, Tone> = {}
    const lower = (t: number, label: string) => {
      let lo = 0, hi = nums.length
      while (lo < hi) {
        const mid = (lo + hi) >> 1
        const tones: Record<number, Tone> = { ...found }
        nums.forEach((_: number, x: number) => { if (x < lo || x >= hi) tones[x] = tones[x] ?? 'muted' })
        tones[mid] = 'active'
        push({ note: `${label}: nums[${mid}] = ${nums[mid]} ${nums[mid] < t ? `< ${t}, so look right` : `≥ ${t}, so set hi = mid`}.`, line: nums[mid] < t ? 7 : 9, array: { values: nums, tones, pointers: { lo, mid, ...(hi < nums.length ? { hi } : {}) } }, vars: { t } })
        if (nums[mid] < t) lo = mid + 1; else hi = mid
      }
      return lo
    }
    const start = lower(target, `lower(${target})`)
    if (start === nums.length || nums[start] !== target) { push({ note: `${target} isn't present.`, line: 13, array: { values: nums }, vars: { result: '[-1,-1]' } }); return frames }
    found[start] = 'found'
    push({ note: `The first ${target} is at index ${start}. Now find where ${target + 1} would start.`, line: 11, array: { values: nums, tones: { ...found } } })
    const end = lower(target + 1, `lower(${target + 1})`) - 1
    for (let x = start; x <= end; x++) found[x] = 'found'
    push({ note: `The run of ${target}s is indices ${start}…${end}.`, line: 14, array: { values: nums, tones: { ...found } }, vars: { result: JSON.stringify([start, end]) } })
    return frames
  },
}
