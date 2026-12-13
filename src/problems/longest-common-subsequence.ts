import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const lcs: Problem = {
  id: 1143,
  slug: 'longest-common-subsequence',
  title: 'Longest Common Subsequence',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'Return the length of the longest subsequence that `text1` and `text2` have in common (characters in order, not necessarily adjacent).',
  intuition: 'Compare the first characters of the two suffixes text1[i:] and text2[j:]. If they match, that character is in the LCS: 1 + LCS of what follows both. If not, one of them must be dropped, so take the better of skipping text1[i] or skipping text2[j]. A 2-D table dp[i][j] stores each suffix pair\'s answer and fills from the bottom-right.',
  steps: [
    'dp has an extra row and column of 0s (an empty string has an LCS of 0).',
    'Fill from the bottom-right: if text1[i] == text2[j], then dp[i][j] = 1 + dp[i+1][j+1] (the diagonal).',
    'Otherwise dp[i][j] = max(dp[i+1][j], dp[i][j+1]) (below or right).',
    'Answer: dp[0][0].',
  ],
  time: 'O(m·n)',
  space: 'O(m·n), reducible to O(min(m, n)) by keeping one row',
  concepts: ['dynamic-programming', 'min-max'],
  pitfalls: ['A subsequence is not a substring: gaps are allowed.', 'Off-by-one: the table is (m+1) × (n+1).'],
  code: `def longestCommonSubsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if text1[i] == text2[j]:
                dp[i][j] = 1 + dp[i + 1][j + 1]
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])
    return dp[0][0]`,
  examples: [
    { label: 'abcde / ace', input: { text1: 'abcde', text2: 'ace' } },
    { label: 'Mixed', input: { text1: 'stone', text2: 'longest' } },
  ],
  visualize(input) {
    const a = text(input, 'text1', 1, 7)
    const b = text(input, 'text2', 1, 7)
    const m = a.length, n = b.length
    const { frames, push } = recorder()
    const dp: (number | null)[][] = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === m || j === n ? 0 : null)))
    const g = (tones: Record<string, Tone> = {}) => ({ label: 'dp[i][j] = LCS of text1[i:] and text2[j:]', cells: dp, tones, rowHead: [...a.split(''), '∅'], colHead: [...b.split(''), '∅'] })
    push({ note: 'The last row and column are 0: an empty suffix has nothing in common with anything.', line: 3, grids: [g()] })
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (a[i] === b[j]) {
          dp[i][j] = 1 + dp[i + 1][j + 1]!
          push({ note: `'${a[i]}' == '${b[j]}': take it! 1 + diagonal (${dp[i + 1][j + 1]}) = ${dp[i][j]}.`, line: 7, grids: [g({ [`${i},${j}`]: 'found', [`${i + 1},${j + 1}`]: 'compare' })], vars: { i, j } })
        } else {
          dp[i][j] = Math.max(dp[i + 1][j]!, dp[i][j + 1]!)
          push({ note: `'${a[i]}' ≠ '${b[j]}': best of skipping one, max(below ${dp[i + 1][j]}, right ${dp[i][j + 1]}) = ${dp[i][j]}.`, line: 9, grids: [g({ [`${i},${j}`]: 'active', [`${i + 1},${j}`]: 'compare', [`${i},${j + 1}`]: 'compare' })], vars: { i, j } })
        }
      }
    }
    push({ note: `LCS length = dp[0][0] = ${dp[0][0]}.`, line: 10, grids: [g({ '0,0': 'found' })], vars: { result: dp[0][0]! } })
    return frames
  },
}
