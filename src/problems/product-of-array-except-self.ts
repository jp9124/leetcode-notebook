import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const productExceptSelf: Problem = {
  id: 238,
  slug: 'product-of-array-except-self',
  title: 'Product of Array Except Self',
  difficulty: 'Medium',
  category: 'Array',
  prompt: 'Return an array `answer` where `answer[i]` is the product of every element of `nums` except `nums[i]`. Do it in O(n) without using division.',
  intuition: 'Everything except i = (everything left of i) × (everything right of i). A left-to-right pass writes each prefix product into `ans`; a right-to-left pass multiplies in the suffix product with a single running variable.',
  steps: [
    'Fill `ans` with 1s.',
    'Pass 1 (left → right): store the running `prefix` in ans[i], then multiply nums[i] into it.',
    'Pass 2 (right → left): multiply ans[i] by the running `suffix`, then multiply nums[i] into it.',
  ],
  time: 'O(n): two passes',
  space: 'O(1) extra (the output array doesn\'t count)',
  concepts: ['prefix-suffix'],
  pitfalls: ['Division fails when the array contains a zero, which is why the problem bans it.', 'Write ans[i] before multiplying nums[i] into the running product, so ans[i] excludes nums[i].'],
  code: `def productExceptSelf(nums):
    n = len(nums)
    ans = [1] * n
    prefix = 1
    for i in range(n):
        ans[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= suffix
        suffix *= nums[i]
    return ans`,
  examples: [
    { label: 'Classic', input: { nums: [1, 2, 3, 4] } },
    { label: 'With zero', input: { nums: [-1, 1, 0, -3, 3] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 2, 10)
    const n = nums.length
    const { frames, push } = recorder()
    const ans = Array(n).fill(1)
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'ans', values: ans, hot })
    push({ note: 'ans starts as all 1s.', line: 3, array: { values: nums }, aux: [row()] })
    let prefix = 1
    for (let i = 0; i < n; i++) {
      const left = Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'compare']))
      ans[i] = prefix
      push({ note: `ans[${i}] = product of everything left of ${i} = ${prefix}.`, line: 6, array: { values: nums, tones: { ...left, [i]: 'active' }, pointers: { i } }, aux: [row(i)], vars: { prefix } })
      prefix *= nums[i]
      push({ note: `Fold nums[${i}] = ${nums[i]} into prefix → ${prefix}.`, line: 7, array: { values: nums, tones: { ...left, [i]: 'compare' }, pointers: { i } }, aux: [row()], vars: { prefix } })
    }
    let suffix = 1
    push({ note: 'Second pass, right to left, carrying the suffix product.', line: 8, array: { values: nums }, aux: [row()], vars: { suffix } })
    for (let i = n - 1; i >= 0; i--) {
      const right = Object.fromEntries(Array.from({ length: n - 1 - i }, (_, k) => [n - 1 - k, 'compare']))
      ans[i] *= suffix
      push({ note: `ans[${i}] *= suffix (${suffix}) → ${ans[i]}. Now it covers both sides.`, line: 10, array: { values: nums, tones: { ...right, [i]: 'active' }, pointers: { i } }, aux: [row(i)], vars: { suffix } })
      suffix *= nums[i]
      push({ note: `Fold nums[${i}] = ${nums[i]} into suffix → ${suffix}.`, line: 11, array: { values: nums, tones: { ...right, [i]: 'compare' }, pointers: { i } }, aux: [row()], vars: { suffix } })
    }
    push({ note: `Done: [${ans.join(', ')}].`, line: 12, array: { values: nums }, aux: [row()], vars: { result: `[${ans.join(', ')}]` } })
    return frames
  },
}
