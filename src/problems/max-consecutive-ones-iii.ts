import type { ArrayState, Problem, Tone } from '../types'
import { bitArray, integer, recorder } from '../viz/helpers'

export const longestOnes: Problem = {
  id: 1004,
  slug: 'max-consecutive-ones-iii',
  title: 'Max Consecutive Ones III',
  difficulty: 'Medium',
  category: 'Sliding Window',
  prompt: 'Given a binary array `nums`, return the length of the longest run of 1s you can get by flipping at most `k` zeros.',
  intuition: 'Rephrase it: find the longest window that contains at most k zeros. Grow the window on the right. Whenever it holds more than k zeros, shrink it from the left until it\'s valid again. Every valid window is a candidate.',
  steps: ['Expand r. If nums[r] is 0, count it.', 'While zeros > k, move l right, uncounting any zero that leaves.', 'best = max(best, r − l + 1).'],
  time: 'O(n): each index enters and leaves the window at most once',
  space: 'O(1)',
  concepts: ['sliding-window'],
  pitfalls: ['You never actually flip anything. Counting the zeros inside the window is enough.'],
  code: `def longestOnes(nums, k):
    l = zeros = best = 0
    for r in range(len(nums)):
        if nums[r] == 0:
            zeros += 1
        while zeros > k:               # too many flips: shrink from the left
            if nums[l] == 0:
                zeros -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
  examples: [
    { label: 'k = 2', input: { nums: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k: 2 } },
    { label: 'k = 1', input: { nums: [0, 1, 1, 0, 1, 0, 1], k: 1 } },
  ],
  visualize(input) {
    const a = bitArray(input, 'nums', 1, 14), k = integer(input, 'k', 0, a.length)
    const { frames, push } = recorder()
    let l = 0, zeros = 0, best = 0
    const view = (r: number, extra: Record<number, Tone> = {}): ArrayState => ({ values: a, window: [l, r], pointers: { l, r }, tones: { ...Object.fromEntries(a.map((x, i) => [i, x ? 'muted' : 'compare'])), ...extra } as Record<number, Tone> })
    for (let r = 0; r < a.length; r++) {
      if (a[r] === 0) { zeros++; push({ note: `A zero enters the window: ${zeros} zero${zeros > 1 ? 's' : ''}, and ${k} may be flipped.`, line: 5, array: view(r, { [r]: zeros > k ? 'bad' : 'active' }), vars: { zeros, best } }) }
      while (zeros > k) {
        if (a[l] === 0) zeros--
        l++
        push({ note: `Too many zeros, so shrink from the left. l moves to ${l}, and ${zeros} zero${zeros === 1 ? '' : 's'} remain.`, line: 9, array: view(r), vars: { zeros, best } })
      }
      const len = r - l + 1
      if (len > best) { best = len; push({ note: `The window [${l}, ${r}] is valid with length ${len}. New best!`, line: 10, array: view(r, { [r]: 'found' }), vars: { zeros, best } }) }
    }
    push({ note: `The longest window with at most ${k} zero${k === 1 ? '' : 's'} has length ${best}.`, line: 11, array: { values: a }, vars: { result: best } })
    return frames
  },
}
