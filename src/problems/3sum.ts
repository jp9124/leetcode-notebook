import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const threeSum: Problem = {
  id: 15,
  slug: '3sum',
  title: '3Sum',
  difficulty: 'Medium',
  category: 'Array',
  prompt: 'Return all unique triplets `[a, b, c]` in `nums` with a + b + c = 0. The answer must not contain duplicate triplets.',
  intuition: 'Sort first. Fix the smallest member nums[i], and the problem becomes Two Sum on a sorted array for −nums[i], which two pointers solve in O(n). Sorting also puts equal values next to each other, so duplicates are easy to skip.',
  steps: [
    'Sort nums.',
    'For each i, skip it if nums[i] equals the previous value (same triplets again).',
    'Two pointers l = i+1, r = end: sum too small → l++, too big → r--.',
    'On a hit, record it, move l, and skip any repeated values of nums[l].',
  ],
  time: 'O(n²): n choices of i × an O(n) two-pointer scan',
  space: 'O(1) extra, apart from the sort and the output',
  concepts: ['two-pointers', 'sorting'],
  pitfalls: ['Forgetting either duplicate skip gives repeated triplets.', 'Early exit: once nums[i] > 0, no triplet can sum to 0 (an optional speed-up).'],
  code: `def threeSum(nums):
    nums.sort()
    res = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
    return res`,
  examples: [
    { label: 'Classic', input: { nums: [-1, 0, 1, 2, -1, -4] } },
    { label: 'Many zeros', input: { nums: [0, 0, 0, 0] } },
    { label: 'Mixed', input: { nums: [-2, 0, 1, 1, 2, -1, -4] } },
  ],
  visualize(input) {
    const nums = [...numArray(input, 'nums', 3, 12)].sort((a, b) => a - b)
    const { frames, push } = recorder()
    const res: string[] = []
    const out = () => ({ kind: 'list' as const, label: 'res', items: res })
    push({ note: `Sorted: [${nums.join(', ')}].`, line: 2, array: { values: nums }, aux: [out()] })
    for (let i = 0; i < nums.length - 2; i++) {
      if (i > 0 && nums[i] === nums[i - 1]) {
        push({ note: `nums[${i}] = ${nums[i]} equals the previous value. Skip it to avoid duplicates.`, line: 6, array: { values: nums, tones: { [i]: 'muted' }, pointers: { i } }, aux: [out()] })
        continue
      }
      let l = i + 1, r = nums.length - 1
      const arr = (t: any = 'active') => ({ values: nums, pointers: { i, l, r }, window: [l, r] as [number, number], tones: { [i]: 'compare', [l]: t, [r]: t } })
      push({ note: `Fix nums[${i}] = ${nums[i]}. Look for a pair summing to ${-nums[i]}.`, line: 7, array: arr(), aux: [out()], vars: { i } })
      while (l < r) {
        const s = nums[i] + nums[l] + nums[r]
        push({ note: `${nums[i]} + ${nums[l]} + ${nums[r]} = ${s}.`, line: 9, array: arr(), aux: [out()], vars: { i, l, r, s } })
        if (s < 0) { l++; push({ note: 'Too small, so move l right.', line: 11, array: arr(), aux: [out()], vars: { i, l, r, s } }) }
        else if (s > 0) { r--; push({ note: 'Too big, so move r left.', line: 13, array: arr(), aux: [out()], vars: { i, l, r, s } }) }
        else {
          res.push(`[${nums[i]}, ${nums[l]}, ${nums[r]}]`)
          push({ note: `Zero! Record [${nums[i]}, ${nums[l]}, ${nums[r]}].`, line: 15, array: arr('found'), aux: [out()], vars: { i, l, r, s } })
          l++
          while (l < r && nums[l] === nums[l - 1]) {
            l++
            push({ note: 'Skip repeated value at l.', line: 18, array: arr(), aux: [out()], vars: { i, l, r } })
          }
        }
      }
    }
    push({ note: `Found ${res.length} triplet${res.length === 1 ? '' : 's'}.`, line: 19, array: { values: nums }, aux: [out()], vars: { result: res.length } })
    return frames
  },
}
