import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const containsNearbyDuplicate: Problem = {
  id: 219,
  slug: 'contains-duplicate-ii',
  title: 'Contains Duplicate II',
  difficulty: 'Easy',
  category: 'Hashmap',
  prompt: 'Return whether there are two indices i ≠ j with nums[i] == nums[j] and |i − j| ≤ k.',
  intuition: 'For each value, only its most recent index matters, because it\'s the closest one to anything coming later. Keep a map from value to latest index. When a value repeats, check the distance to that index and then update it.',
  steps: ['For each (i, x): if x was seen and i − last[x] ≤ k, return True.', 'Set last[x] = i.', 'Return False.'],
  time: 'O(n)',
  space: 'O(n), or O(k) with a sliding-window set',
  concepts: ['hash-map', 'sliding-window'],
  pitfalls: ['Update last[x] even when the distance is too large. A later repeat should be measured from the newest index.'],
  code: `def containsNearbyDuplicate(nums, k):
    last = {}                          # value -> latest index
    for i, x in enumerate(nums):
        if x in last and i - last[x] <= k:
            return True
        last[x] = i
    return False`,
  examples: [
    { label: 'Distance 3', input: { nums: [1, 2, 3, 1], k: 3 } },
    { label: 'Adjacent', input: { nums: [1, 0, 1, 1], k: 1 } },
    { label: 'Too far', input: { nums: [1, 2, 3, 1, 2, 3], k: 2 } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14), k = integer(input, 'k', 0, 20)
    const { frames, push } = recorder()
    const last = new Map<number, number>()
    const aux = (hot?: number) => [{ kind: 'map' as const, label: 'last index', entries: [...last.entries()].map(([a, b]) => [String(a), b] as [string, number]), hot: hot === undefined ? undefined : String(hot) }]
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i]
      if (last.has(x)) {
        const d = i - last.get(x)!
        if (d <= k) { push({ note: `${x} was last at index ${last.get(x)}, distance ${d} ≤ ${k}. True.`, line: 5, array: { values: nums, tones: { [i]: 'found', [last.get(x)!]: 'found' }, pointers: { i } }, aux: aux(x), vars: { result: 'True' } }); return frames }
        push({ note: `${x} was last at index ${last.get(x)}, but distance ${d} > ${k}. Remember the newer index.`, line: 6, array: { values: nums, tones: { [i]: 'active', [last.get(x)!]: 'bad' }, pointers: { i } }, aux: aux(x) })
      } else push({ note: `${x} hasn't been seen before.`, line: 6, array: { values: nums, tones: { [i]: 'active' }, pointers: { i } }, aux: aux(x) })
      last.set(x, i)
    }
    push({ note: `No repeat within distance ${k}. False.`, line: 7, array: { values: nums }, aux: aux(), vars: { result: 'False' } })
    return frames
  },
}
