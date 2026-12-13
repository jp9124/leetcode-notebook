import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const findTargetSumWays: Problem = {
  id: 494,
  slug: 'target-sum',
  title: 'Target Sum',
  difficulty: 'Medium',
  category: '2-D Dynamic Programming',
  prompt: 'Put + or − in front of each number. Count the sign assignments that make the expression equal `target`.',
  intuition: 'After processing some prefix of nums, all that matters is the running sum and how many ways reach it. Keep a map from sum to ways. Each number splits every entry in two (s + x and s − x), and entries that land on the same sum add their counts. That merging is why this is DP and not a 2ⁿ enumeration.',
  steps: ['dp = {0: 1}.', 'For each x, build nxt with nxt[s ± x] += ways for every s in dp.', 'Return dp[target] (or 0).'],
  time: 'O(n · S), where S is the range of reachable sums',
  space: 'O(S)',
  concepts: ['dynamic-programming', 'hash-map'],
  pitfalls: ['Another approach: the count of subsets summing to (total + target) / 2. It is neat but has parity and sign edge cases.'],
  code: `from collections import defaultdict

def findTargetSumWays(nums, target):
    dp = {0: 1}                        # running sum -> number of ways
    for x in nums:
        nxt = defaultdict(int)
        for s, ways in dp.items():
            nxt[s + x] += ways
            nxt[s - x] += ways
        dp = nxt
    return dp.get(target, 0)`,
  examples: [{ label: 'Five ones', input: { nums: [1, 1, 1, 1, 1], target: 3 } }, { label: 'Mixed', input: { nums: [2, 1, 3, 1], target: 1 } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 7)
    const target = integer(input, 'target', -100, 100)
    let dp = new Map<number, number>([[0, 1]])
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i?: number) => push({ note, line, array: { values: nums, tones: i !== undefined ? { [i]: 'active' } : {} }, aux: [{ kind: 'map', label: 'dp: sum → ways', entries: [...dp].sort((a, b) => a[0] - b[0]).map(([s, w]) => [String(s), w] as [string, number]), hot: dp.has(target) ? String(target) : undefined }], vars: { target } })
    snap('Before any numbers, the sum is 0 in exactly one way.', 4)
    nums.forEach((x, i) => {
      const nxt = new Map<number, number>()
      for (const [s, w] of dp) { nxt.set(s + x, (nxt.get(s + x) ?? 0) + w); nxt.set(s - x, (nxt.get(s - x) ?? 0) + w) }
      dp = nxt
      snap(`±${x}: every sum branches both ways, and branches that meet add their counts. ${dp.size} distinct sums.`, 10, i)
    })
    const res = dp.get(target) ?? 0
    snap(`${res} way${res === 1 ? '' : 's'} reach ${target}.`, 11)
    frames[frames.length - 1].vars = { result: res }
    return frames
  },
}
