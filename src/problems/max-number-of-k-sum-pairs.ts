import type { ArrayState, Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const maxOperations: Problem = {
  id: 1679,
  slug: 'max-number-of-k-sum-pairs',
  title: 'Max Number of K-Sum Pairs',
  difficulty: 'Medium',
  category: 'Two Pointers',
  prompt: 'In one operation, remove two numbers from `nums` that add up to `k`. Return the maximum number of operations.',
  intuition: 'Sort, then squeeze from both ends exactly as in Two Sum II. If the pair sums to k, remove both. If the sum is too small, the smallest number can\'t pair with anything left, so drop it. If it\'s too big, drop the largest. Each step discards at least one number that can never be used.',
  steps: ['Sort nums. Put l at the start and r at the end.', 'sum == k: count it, and move both pointers inward.', 'sum < k: move l right. sum > k: move r left.'],
  time: 'O(n log n)',
  space: 'O(1) besides the sort',
  concepts: ['two-pointers', 'sorting'],
  pitfalls: ['A hash-map counter also works in O(n): for each x, if k - x has a count, use it. Otherwise record x.'],
  code: `def maxOperations(nums, k):
    nums.sort()
    l, r, ops = 0, len(nums) - 1, 0
    while l < r:
        s = nums[l] + nums[r]
        if s == k:
            ops += 1
            l += 1
            r -= 1
        elif s < k:
            l += 1
        else:
            r -= 1
    return ops`,
  examples: [
    { label: 'Two pairs', input: { nums: [1, 2, 3, 4], k: 5 } },
    { label: 'Duplicates', input: { nums: [3, 1, 3, 4, 3], k: 6 } },
  ],
  visualize(input) {
    const a = [...numArray(input, 'nums', 1, 14)].sort((x, y) => x - y)
    const k = integer(input, 'k', -100, 100)
    const { frames, push } = recorder()
    const gone = new Set<number>()
    let l = 0, r = a.length - 1, ops = 0
    const view = (extra: Record<number, Tone> = {}): ArrayState => ({ values: a, pointers: l < r ? { l, r } : {}, tones: { ...Object.fromEntries([...gone].map((i) => [i, 'found'])), ...extra } as Record<number, Tone> })
    push({ note: 'Sorted, so the smallest number is on the left and the largest on the right.', line: 2, array: view(), vars: { k, ops } })
    while (l < r) {
      const s = a[l] + a[r]
      push({ note: `${a[l]} + ${a[r]} = ${s}.`, line: 5, array: view({ [l]: 'active', [r]: 'active' }), vars: { k, s, ops } })
      if (s === k) { ops++; gone.add(l); gone.add(r); push({ note: `That's k: remove both. ${ops} operation${ops > 1 ? 's' : ''} so far.`, line: 7, array: view(), vars: { k, s, ops } }); l++; r-- }
      else if (s < k) { push({ note: `Too small. ${a[l]} can't reach k even with the largest number left, so drop it.`, line: 11, array: view({ [l]: 'bad' }), vars: { k, s, ops } }); l++ }
      else { push({ note: `Too big. ${a[r]} overshoots even with the smallest number left, so drop it.`, line: 13, array: view({ [r]: 'bad' }), vars: { k, s, ops } }); r-- }
    }
    push({ note: `The pointers met. ${ops} operation${ops === 1 ? '' : 's'}.`, line: 14, array: view(), vars: { result: ops } })
    return frames
  },
}
