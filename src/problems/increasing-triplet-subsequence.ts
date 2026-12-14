import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const increasingTriplet: Problem = {
  id: 334,
  slug: 'increasing-triplet-subsequence',
  title: 'Increasing Triplet Subsequence',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Return whether there are indices i < j < k with `nums[i] < nums[j] < nums[k]`. Aim for O(n) time and O(1) space.',
  intuition: 'Keep two numbers. `first` is the smallest value seen so far, and `second` is the smallest value that has something smaller before it. Any later x greater than `second` finishes a triplet. Overwriting `first` with a newer, smaller value doesn\'t break this: `second` still remembers that some valid pair existed.',
  steps: ['first = second = ∞.', 'For each x: if x ≤ first, set first = x. Else if x ≤ second, set second = x.', 'Otherwise x > second > first: return True.', 'If the loop ends, return False.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy'],
  pitfalls: ['Use ≤, not <. Equal values must not count as increasing.', 'When `first` is replaced, it can end up after `second` in the array. That\'s fine, because second still proves that some smaller value came before it.'],
  code: `def increasingTriplet(nums):
    first = second = float('inf')
    for x in nums:
        if x <= first:
            first = x                  # smallest so far
        elif x <= second:
            second = x                 # smallest value with something smaller before it
        else:
            return True                # x > second > first
    return False`,
  examples: [
    { label: 'Tricky', input: { nums: [2, 1, 5, 0, 4, 6] } },
    { label: 'Decreasing', input: { nums: [5, 4, 3, 2, 1] } },
  ],
  visualize(input) {
    const a = numArray(input, 'nums', 1, 12)
    const { frames, push } = recorder()
    let first = Infinity, second = Infinity
    let fi = -1, si = -1
    const show = (v: number) => (v === Infinity ? '∞' : v)
    const view = (i: number, extra: Record<number, Tone> = {}) => ({
      values: a, pointers: { x: i },
      tones: { ...(fi >= 0 ? { [fi]: 'compare' } : {}), ...(si >= 0 ? { [si]: 'active' } : {}), ...extra } as Record<number, Tone>,
    })
    push({ note: 'first and second both start at ∞.', line: 2, array: { values: a }, vars: { first: '∞', second: '∞' } })
    for (let i = 0; i < a.length; i++) {
      const x = a[i]
      if (x <= first) { first = x; fi = i; push({ note: `${x} ≤ first, so it becomes the new smallest value.`, line: 5, array: view(i), vars: { first: show(first), second: show(second) } }) }
      else if (x <= second) { second = x; si = i; push({ note: `${x} > first but ≤ second: the smallest value that has something smaller before it.`, line: 7, array: view(i), vars: { first: show(first), second: show(second) } }) }
      else { push({ note: `${x} > second (${second}) > first: found an increasing triplet.`, line: 9, array: view(i, { [i]: 'found' }), vars: { first: show(first), second: show(second), result: 'True' } }); return frames }
    }
    push({ note: 'No value ever beat second. Return False.', line: 10, array: { values: a }, vars: { first: show(first), second: show(second), result: 'False' } })
    return frames
  },
}
