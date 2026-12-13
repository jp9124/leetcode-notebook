import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const numDistinct: Problem = {
  id: 115,
  slug: 'distinct-subsequences',
  title: 'Distinct Subsequences',
  difficulty: 'Hard',
  category: '2-D Dynamic Programming',
  prompt: 'Return the number of distinct subsequences of `s` that equal `t`.',
  intuition: 'dp[i][j] is the number of ways s[i:] can produce t[j:]. You can always skip s[i] (dp[i+1][j]). If s[i] == t[j], you can also use it to match t[j] (dp[i+1][j+1]). An empty t can be matched in exactly one way: skip everything.',
  steps: ['dp[i][n] = 1 for every i.', 'dp[i][j] = dp[i+1][j] + (s[i] == t[j] ? dp[i+1][j+1] : 0).', 'Return dp[0][0].'],
  time: 'O(m·n)',
  space: 'O(m·n)',
  concepts: ['dynamic-programming'],
  pitfalls: ['dp[m][j] for j < n is 0: an empty s can\'t form a non-empty t.'],
  code: `def numDistinct(s, t):
    m, n = len(s), len(t)
    dp = [[0] * (n + 1) for _ in range(m + 1)]   # ways s[i:] can form t[j:]
    for i in range(m + 1):
        dp[i][n] = 1                   # an empty t matches in one way
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            dp[i][j] = dp[i + 1][j]    # skip s[i]
            if s[i] == t[j]:
                dp[i][j] += dp[i + 1][j + 1]   # use s[i] for t[j]
    return dp[0][0]`,
  examples: [{ label: 'rabbbit', input: { s: 'rabbbit', t: 'rabbit' } }, { label: 'babgbag', input: { s: 'babgbag', t: 'bag' } }],
  visualize(input) {
    const s = text(input, 's', 1, 8), t = text(input, 't', 1, 6)
    const m = s.length, n = t.length
    const dp: (number | string)[][] = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (j === n ? 1 : i === m ? 0 : '')))
    const { frames, push } = recorder()
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) => push({ note, line, grids: [{ label: 'dp[i][j] = ways s[i:] forms t[j:]', cells: dp, rowHead: [...s.split(''), '∅'], colHead: [...t.split(''), '∅'], tones }] })
    snap('Last column: an empty t is matched in one way. Bottom row: an empty s can\'t form a non-empty t.', 5)
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
      const skip = dp[i + 1][j] as number
      const use = s[i] === t[j] ? (dp[i + 1][j + 1] as number) : 0
      dp[i][j] = skip + use
      snap(s[i] === t[j] ? `'${s[i]}' matches: skip it (${skip}) + use it (${use}) = ${dp[i][j]}.` : `'${s[i]}' ≠ '${t[j]}': skip it, ${skip}.`, s[i] === t[j] ? 10 : 8, { [`${i},${j}`]: 'active', [`${i + 1},${j}`]: 'compare', ...(s[i] === t[j] ? { [`${i + 1},${j + 1}`]: 'compare' as Tone } : {}) })
    }
    snap(`${dp[0][0]} distinct subsequences.`, 11, { '0,0': 'found' })
    frames[frames.length - 1].vars = { result: dp[0][0] }
    return frames
  },
}
