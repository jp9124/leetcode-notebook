import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const pivotIndex: Problem = {
  id: 724,
  slug: 'find-pivot-index',
  title: 'Find Pivot Index',
  difficulty: 'Easy',
  category: 'Prefix Sum',
  prompt: 'Return the leftmost index where the sum of the numbers strictly to its left equals the sum strictly to its right, or −1 if there is none.',
  intuition: 'Once you know the total, the right-hand sum follows from the left-hand one: right = total − left − nums[i]. So one pass with a running left sum checks every index in O(1).',
  steps: ['total = sum(nums). left = 0.', 'At each i, if left == total − left − nums[i], return i.', 'Otherwise add nums[i] to left. If nothing matches, return −1.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['prefix-suffix'],
  pitfalls: ['The pivot itself belongs to neither side.', 'Index 0 can be the pivot (its left sum is 0), and so can the last index.'],
  code: `def pivotIndex(nums):
    total, left = sum(nums), 0
    for i, x in enumerate(nums):
        if left == total - left - x:   # left sum == right sum
            return i
        left += x
    return -1`,
  examples: [
    { label: 'Middle', input: { nums: [1, 7, 3, 6, 5, 6] } },
    { label: 'None', input: { nums: [1, 2, 3] } },
    { label: 'Index 0', input: { nums: [2, 1, -1] } },
  ],
  visualize(input) {
    const a = numArray(input, 'nums', 1, 12)
    const { frames, push } = recorder()
    const total = a.reduce((x, y) => x + y, 0)
    let left = 0
    push({ note: `total = ${total}. The left sum starts at 0.`, line: 2, array: { values: a }, vars: { total, left } })
    for (let i = 0; i < a.length; i++) {
      const right = total - left - a[i]
      const tones = Object.fromEntries(a.map((_, j) => [j, j < i ? 'compare' : j > i ? 'muted' : 'active'])) as Record<number, Tone>
      if (left === right) {
        tones[i] = 'found'
        push({ note: `Left sum ${left} = right sum ${right}. Index ${i} is the pivot.`, line: 5, array: { values: a, pointers: { i }, tones }, vars: { left, right, result: i } })
        return frames
      }
      push({ note: `At index ${i}: left ${left}, right ${total} − ${left} − ${a[i]} = ${right}. Not equal.`, line: 4, array: { values: a, pointers: { i }, tones }, vars: { left, right } })
      left += a[i]
    }
    push({ note: 'No index balances the two sides. Return −1.', line: 7, array: { values: a }, vars: { result: -1 } })
    return frames
  },
}
