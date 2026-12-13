import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const isMatch: Problem = {
  id: 10,
  slug: 'regular-expression-matching',
  title: 'Regular Expression Matching',
  difficulty: 'Hard',
  category: '2-D Dynamic Programming',
  prompt: 'Implement matching for `.` (any one character) and `*` (zero or more of the preceding element). The pattern must cover the whole string.',
  intuition: 'dp[i][j] says whether s[i:] matches p[j:]. Let first mean that s[i] exists and matches p[j]. If p[j+1] is "*", either use the starred element zero times (skip two pattern characters: dp[i][j+2]) or use it once more, which consumes s[i] while keeping the pattern at j (first and dp[i+1][j]). Otherwise consume one character from each (first and dp[i+1][j+1]). Fill the table from the bottom-right.',
  steps: ['dp[m][n] = True.', 'For i from m down to 0 and j from n−1 down to 0:', 'first = i < m and p[j] in (s[i], ".").', 'Star next: dp[i][j] = dp[i][j+2] or (first and dp[i+1][j]).', 'Otherwise: dp[i][j] = first and dp[i+1][j+1].'],
  time: 'O(m·n)',
  space: 'O(m·n)',
  concepts: ['dynamic-programming', 'memoization'],
  pitfalls: ['i runs all the way to m (an empty s), because "a*" can still match nothing.', 'Look ahead for "*" at j + 1. The star belongs to the element before it.'],
  code: `def isMatch(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]   # s[i:] matches p[j:]
    dp[m][n] = True
    for i in range(m, -1, -1):
        for j in range(n - 1, -1, -1):
            first = i < m and p[j] in (s[i], '.')
            if j + 1 < n and p[j + 1] == '*':
                dp[i][j] = dp[i][j + 2] or (first and dp[i + 1][j])
            else:
                dp[i][j] = first and dp[i + 1][j + 1]
    return dp[0][0]`,
  examples: [{ label: 'aab ~ c*a*b', input: { s: 'aab', p: 'c*a*b' } }, { label: 'aa ~ a', input: { s: 'aa', p: 'a' } }, { label: 'ab ~ .*', input: { s: 'ab', p: '.*' } }, { label: 'mississippi', input: { s: 'missis', p: 'mis*is*.p*' } }],
  visualize(input) {
    const s = input?.s, p = input?.p
    if (typeof s !== 'string' || !/^[a-z]{0,7}$/.test(s)) throw new Error('"s" must be 0–7 lowercase letters')
    if (typeof p !== 'string' || !/^[a-z.*]{1,10}$/.test(p) || p[0] === '*' || p.includes('**')) throw new Error('"p" must be 1–10 characters of a–z, "." and "*", with every "*" following a letter or "."')
    const m = s.length, n = p.length
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false))
    dp[m][n] = true
    const { frames, push } = recorder()
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) => push({ note, line, grids: [{ label: 'dp[i][j]: s[i:] matches p[j:]', cells: dp.map((r) => r.map((b) => (b ? '✓' : '·'))), rowHead: [...s.split(''), '∅'], colHead: [...p.split(''), '∅'], tones }] })
    snap('An empty string matches an empty pattern.', 4, { [`${m},${n}`]: 'found' })
    for (let i = m; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
      if (p[j] === '*') continue
      const first = i < m && (p[j] === s[i] || p[j] === '.')
      if (j + 1 < n && p[j + 1] === '*') {
        const zero = dp[i][j + 2], more = first && dp[i + 1][j]
        dp[i][j] = zero || more
        snap(`'${p[j]}*' at ${s.slice(i) || '∅'}: ${zero ? 'use it zero times ✓' : more ? `use it again, since '${s[i]}' matches ✓` : 'neither zero uses nor one more works'}.`, 9, { [`${i},${j}`]: dp[i][j] ? 'found' : 'active', [`${i},${j + 2}`]: 'compare', ...(i < m ? { [`${i + 1},${j}`]: 'compare' as Tone } : {}) })
      } else {
        dp[i][j] = first && dp[i + 1][j + 1]
        snap(first ? `'${p[j]}' matches '${s[i]}'. The rest must also match: ${dp[i][j] ? '✓' : '✗'}.` : `'${p[j]}' can't match ${i < m ? `'${s[i]}'` : 'the end of s'}.`, 11, { [`${i},${j}`]: dp[i][j] ? 'found' : 'active', ...(i < m ? { [`${i + 1},${j + 1}`]: 'compare' as Tone } : {}) })
      }
    }
    snap(dp[0][0] ? 'The whole string matches.' : 'No match.', 12, { '0,0': dp[0][0] ? 'found' : 'bad' })
    frames[frames.length - 1].vars = { result: dp[0][0] ? 'True' : 'False' }
    return frames
  },
}
