import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const isInterleave: Problem = {
  id: 97,
  slug: 'interleaving-string',
  title: 'Interleaving String',
  difficulty: 'Medium',
  category: '2-D Dynamic Programming',
  prompt: 'Is `s3` formed by interleaving `s1` and `s2`, keeping the order of characters within each?',
  intuition: 'Track how much of each string has been used: dp[i][j] is true when s1[:i] and s2[:j] can interleave into s3[:i+j]. The next character of s3 must come from one of the two strings. So dp[i][j] is true if you can arrive from above (dp[i−1][j], taking s1[i−1]) or from the left (dp[i][j−1], taking s2[j−1]) and that character matches s3[i+j−1].',
  steps: ['Lengths don\'t add up → False.', 'dp[0][0] = True.', 'dp[i][j] = (dp[i−1][j] and s1[i−1] == s3[i+j−1]) or (dp[i][j−1] and s2[j−1] == s3[i+j−1]).', 'Return dp[m][n].'],
  time: 'O(m·n)',
  space: 'O(m·n). A single row is enough for O(n).',
  concepts: ['dynamic-programming'],
  pitfalls: ['A greedy approach (take from whichever string matches) fails when both match. You need both branches.'],
  code: `def isInterleave(s1, s2, s3):
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    dp = [[False] * (n + 1) for _ in range(m + 1)]   # s1[:i] + s2[:j] → s3[:i+j]
    dp[0][0] = True
    for i in range(m + 1):
        for j in range(n + 1):
            if i and dp[i - 1][j] and s1[i - 1] == s3[i + j - 1]:
                dp[i][j] = True
            if j and dp[i][j - 1] and s2[j - 1] == s3[i + j - 1]:
                dp[i][j] = True
    return dp[m][n]`,
  examples: [{ label: 'Yes', input: { s1: 'aabcc', s2: 'dbbca', s3: 'aadbbcbcac' } }, { label: 'No', input: { s1: 'aabcc', s2: 'dbbca', s3: 'aadbbbaccc' } }, { label: 'Short', input: { s1: 'ab', s2: 'cd', s3: 'acdb' } }],
  visualize(input) {
    const s1 = text(input, 's1', 0, 6), s2 = text(input, 's2', 0, 6), s3 = text(input, 's3', 0, 12)
    const m = s1.length, n = s2.length
    const { frames, push } = recorder()
    if (m + n !== s3.length) { push({ note: `${m} + ${n} ≠ ${s3.length}, so it can't be an interleaving.`, line: 4, vars: { result: 'False' } }); return frames }
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false))
    const cells = () => dp.map((r) => r.map((b) => (b ? '✓' : '·')))
    const snap = (note: string, line: number, tones: Record<string, Tone>, k?: number) => push({ note, line, array: { label: 's3', values: s3.split(''), tones: k !== undefined ? { [k]: 'active' } : {} }, grids: [{ label: 'dp[i][j]: s1[:i] + s2[:j] can form s3[:i+j]', cells: cells(), rowHead: ['', ...s1.split('')], colHead: ['', ...s2.split('')], tones }] })
    dp[0][0] = true
    snap('Two empty prefixes make the empty prefix of s3.', 6, { '0,0': 'found' })
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
      if (!i && !j) continue
      const k = i + j - 1
      const up = i > 0 && dp[i - 1][j] && s1[i - 1] === s3[k]
      const left = j > 0 && dp[i][j - 1] && s2[j - 1] === s3[k]
      dp[i][j] = up || left
      const t: Record<string, Tone> = { [`${i},${j}`]: dp[i][j] ? 'found' : 'active' }
      if (i) t[`${i - 1},${j}`] = 'compare'
      if (j) t[`${i},${j - 1}`] = 'compare'
      snap(dp[i][j] ? `s3[${k}]='${s3[k]}' comes from ${up ? `s1 ('${s1[i - 1]}', from above)` : `s2 ('${s2[j - 1]}', from the left)`}: ✓.` : `s3[${k}]='${s3[k]}' can't be produced here.`, up ? 10 : left ? 12 : 11, t, k)
    }
    snap(dp[m][n] ? 'dp[m][n] is ✓: it is an interleaving.' : 'dp[m][n] is false.', 13, { [`${m},${n}`]: dp[m][n] ? 'found' : 'bad' })
    frames[frames.length - 1].vars = { result: dp[m][n] ? 'True' : 'False' }
    return frames
  },
}
