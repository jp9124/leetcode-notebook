import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const maxSlidingWindow: Problem = {
  id: 239,
  slug: 'sliding-window-maximum',
  title: 'Sliding Window Maximum',
  difficulty: 'Hard',
  category: 'Sliding Window',
  prompt: 'Return the maximum of every window of size `k` as it slides across `nums`, from left to right.',
  intuition: 'Keep a deque of indices whose values decrease from front to back. When a new value arrives, every smaller value behind it can never be a window maximum again (the new one is both larger and stays longer), so pop them. The front of the deque is always the current maximum. Pop it once it slides out of the window.',
  steps: [
    'Pop from the back while the back\'s value < x, then append i.',
    'If the front index has fallen out of the window (≤ i − k), pop it from the front.',
    'Once the first full window is reached, record nums[dq[0]].',
  ],
  time: 'O(n): each index is pushed and popped at most once',
  space: 'O(k)',
  concepts: ['monotonic-stack', 'deque', 'sliding-window'],
  pitfalls: ['Store indices, not values: you need them to know when the front leaves the window.', 'A heap also works, in O(n log n), using lazy deletion.'],
  code: `from collections import deque

def maxSlidingWindow(nums, k):
    dq, res = deque(), []        # indices; their values decrease
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] < x:
            dq.pop()                 # smaller values can never be a max again
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()             # front slid out of the window
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res`,
  examples: [{ label: 'Classic', input: { nums: [1, 3, -1, -3, 5, 3, 6, 7], k: 3 } }, { label: 'Descending', input: { nums: [9, 8, 7, 6, 5, 10], k: 2 } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 12)
    const k = integer(input, 'k', 1, nums.length)
    const { frames, push } = recorder()
    const dq: number[] = []
    const res: number[] = []
    const snap = (note: string, line: number, i: number) =>
      push({
        note, line,
        array: { values: nums, window: [Math.max(0, i - k + 1), i], pointers: { i }, tones: { ...Object.fromEntries(dq.map((d) => [d, 'compare'])), ...(dq.length ? { [dq[0]]: 'found' } : {}), [i]: 'active' } },
        aux: [{ kind: 'list', label: 'deque (front → back), as value@index', items: dq.map((d) => `${nums[d]}@${d}`), hot: dq.length ? [0] : [] }, { kind: 'list', label: 'res', items: res.map(String) }],
      })
    nums.forEach((x, i) => {
      while (dq.length && nums[dq[dq.length - 1]] < x) { const p = dq.pop()!; snap(`${nums[p]} < ${x}: it can never be a window max again, so pop it.`, 7, i) }
      dq.push(i)
      snap(`Append ${x}@${i}.`, 8, i)
      if (dq[0] <= i - k) { const p = dq.shift()!; snap(`${nums[p]}@${p} slid out of the window. Pop it from the front.`, 10, i) }
      if (i >= k - 1) { res.push(nums[dq[0]]); snap(`The window ends at ${i}: its max is the front, ${nums[dq[0]]}.`, 12, i) }
    })
    frames[frames.length - 1].vars = { result: `[${res.join(', ')}]` }
    return frames
  },
}
