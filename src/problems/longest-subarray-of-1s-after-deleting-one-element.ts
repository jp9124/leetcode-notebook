import type { ArrayState, Problem, Tone } from '../types'
import { bitArray, recorder } from '../viz/helpers'

export const longestSubarray: Problem = {
  id: 1493,
  slug: 'longest-subarray-of-1s-after-deleting-one-element',
  title: "Longest Subarray of 1's After Deleting One Element",
  difficulty: 'Medium',
  category: 'Sliding Window',
  prompt: 'Delete exactly one element from the binary array `nums`. Return the length of the longest run of 1s in the result.',
  intuition: 'This is Max Consecutive Ones III with k = 1: find the longest window with at most one zero. That zero is the element you delete, so the answer is the window length minus 1. Even an all-1s array has to lose one element, and that\'s why it\'s always `r − l`, never `r − l + 1`.',
  steps: ['Grow r and count zeros.', 'While there are 2 zeros, shrink from the left.', 'best = max(best, r − l), the window size minus the deleted element.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['sliding-window'],
  pitfalls: ['[1, 1, 1] gives 2, not 3: one element must be deleted even when there\'s no zero.'],
  code: `def longestSubarray(nums):
    l = zeros = best = 0
    for r in range(len(nums)):
        if nums[r] == 0:
            zeros += 1
        while zeros > 1:               # at most one zero may be deleted
            if nums[l] == 0:
                zeros -= 1
            l += 1
        best = max(best, r - l)        # window minus the deleted element
    return best`,
  examples: [
    { label: 'One gap', input: { nums: [1, 1, 0, 1] } },
    { label: 'Two gaps', input: { nums: [0, 1, 1, 1, 0, 1, 1, 0, 1] } },
    { label: 'All ones', input: { nums: [1, 1, 1] } },
  ],
  visualize(input) {
    const a = bitArray(input, 'nums', 1, 14)
    const { frames, push } = recorder()
    let l = 0, zeros = 0, best = 0
    const view = (r: number, extra: Record<number, Tone> = {}): ArrayState => ({ values: a, window: [l, r], pointers: { l, r }, tones: { ...Object.fromEntries(a.map((x, i) => [i, x ? 'muted' : 'compare'])), ...extra } as Record<number, Tone> })
    for (let r = 0; r < a.length; r++) {
      if (a[r] === 0) { zeros++; push({ note: zeros > 1 ? 'A second zero, so the window must shrink.' : 'A zero enters. It can be the deleted element.', line: 5, array: view(r, { [r]: zeros > 1 ? 'bad' : 'active' }), vars: { zeros, best } }) }
      while (zeros > 1) {
        if (a[l] === 0) zeros--
        l++
        push({ note: `Shrink: l moves to ${l}.`, line: 9, array: view(r), vars: { zeros, best } })
      }
      if (r - l > best) { best = r - l; push({ note: `The window [${l}, ${r}] minus one deleted element leaves ${best} ones. New best.`, line: 10, array: view(r, { [r]: 'found' }), vars: { zeros, best } }) }
    }
    push({ note: `Longest run of 1s after one deletion: ${best}.`, line: 11, array: { values: a }, vars: { result: best } })
    return frames
  },
}
