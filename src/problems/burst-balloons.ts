import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxCoins: Problem = {
  id: 312,
  slug: 'burst-balloons',
  title: 'Burst Balloons',
  difficulty: 'Hard',
  category: '2-D Dynamic Programming',
  prompt: 'Bursting balloon i earns `nums[left] · nums[i] · nums[right]`, where left and right are its current neighbours (missing neighbours count as 1). Return the maximum coins from bursting them all.',
  intuition: 'Choosing which balloon to burst first is a dead end, because the neighbours keep changing. Instead, choose which balloon in an interval (l, r) bursts last. At that moment its neighbours are exactly l and r, which are fixed walls. Everything left of k and right of k was burst before it, as two independent subproblems. Pad nums with a 1 on each end, then fill the table from short intervals to long ones.',
  steps: ['nums = [1] + nums + [1].', 'dp[l][r] = best coins from the balloons strictly between l and r.', 'dp[l][r] = max over k of dp[l][k] + nums[l]·nums[k]·nums[r] + dp[k][r].', 'Answer: dp[0][n−1].'],
  time: 'O(n³)',
  space: 'O(n²)',
  concepts: ['dynamic-programming'],
  pitfalls: ['"Last to burst" is the key idea. With "first to burst", the two sides still depend on each other.'],
  code: `def maxCoins(nums):
    nums = [1] + nums + [1]
    n = len(nums)
    dp = [[0] * n for _ in range(n)]   # best for balloons strictly between l and r
    for length in range(2, n):
        for l in range(n - length):
            r = l + length
            for k in range(l + 1, r):  # k = the LAST balloon burst in (l, r)
                dp[l][r] = max(dp[l][r],
                               dp[l][k] + nums[l] * nums[k] * nums[r] + dp[k][r])
    return dp[0][n - 1]`,
  examples: [{ label: '3 1 5 8', input: { nums: [3, 1, 5, 8] } }, { label: 'Two', input: { nums: [1, 5] } }],
  visualize(input) {
    const raw = numArray(input, 'nums', 1, 6)
    if (raw.some((x) => x < 0 || x > 100)) throw new Error('values must be 0..100')
    const v = [1, ...raw, 1]
    const n = v.length
    const dp: (number | string)[][] = Array.from({ length: n }, (_, l) => Array.from({ length: n }, (_, r) => (r > l ? (r - l === 1 ? 0 : '') : '—')))
    const { frames, push } = recorder()
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}, arr: Record<number, Tone> = {}) => push({ note, line, array: { label: 'padded nums', values: v, tones: arr }, grids: [{ label: 'dp[l][r] (row l, column r)', cells: dp, rowHead: v.map((_, i) => i), colHead: v.map((_, i) => i), tones }] })
    snap('Pad with 1s. Neighbouring walls (r = l + 1) have nothing between them, so they score 0.', 4)
    for (let len = 2; len < n; len++) for (let l = 0; l + len < n; l++) {
      const r = l + len
      let best = 0, bk = l + 1
      for (let k = l + 1; k < r; k++) {
        const val = (dp[l][k] as number) + v[l] * v[k] * v[r] + (dp[k][r] as number)
        if (val > best) { best = val; bk = k }
      }
      dp[l][r] = best
      snap(`(${l}, ${r}): best if balloon ${bk} (value ${v[bk]}) bursts last: ${dp[l][bk]} + ${v[l]}·${v[bk]}·${v[r]} + ${dp[bk][r]} = ${best}.`, 10, { [`${l},${r}`]: 'active', [`${l},${bk}`]: 'compare', [`${bk},${r}`]: 'compare' }, { [l]: 'compare', [r]: 'compare', [bk]: 'active' })
    }
    snap(`Max coins = dp[0][${n - 1}] = ${dp[0][n - 1]}.`, 11, { [`0,${n - 1}`]: 'found' })
    frames[frames.length - 1].vars = { result: dp[0][n - 1] }
    return frames
  },
}
