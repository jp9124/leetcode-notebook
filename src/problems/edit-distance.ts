import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const minDistance: Problem = {
  id: 72,
  slug: 'edit-distance',
  title: 'Edit Distance',
  difficulty: 'Medium',
  category: '2-D Dynamic Programming',
  prompt: 'Return the minimum number of single-character inserts, deletes or replacements needed to turn `word1` into `word2`.',
  intuition: 'dp[i][j] is the cost to turn word1[i:] into word2[j:]. If the first characters match, they cost nothing: move diagonally. Otherwise pay 1 for the cheapest of three moves. Delete word1[i] (down), insert word2[j] (right), or replace one with the other (diagonal). Base cases: an empty remainder on either side costs its length.',
  steps: ['dp[i][n] = m − i and dp[m][j] = n − j.', 'Match → dp[i+1][j+1].', 'Otherwise 1 + min(delete ↓, insert →, replace ↘).', 'Return dp[0][0].'],
  time: 'O(m·n)',
  space: 'O(m·n)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Insert keeps i and advances j. It is easy to mix up which index moves.'],
  code: `def minDistance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]   # cost for word1[i:] → word2[j:]
    for i in range(m + 1):
        dp[i][n] = m - i               # delete the rest
    for j in range(n + 1):
        dp[m][j] = n - j               # insert the rest
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if word1[i] == word2[j]:
                dp[i][j] = dp[i + 1][j + 1]
            else:
                dp[i][j] = 1 + min(dp[i + 1][j],       # delete
                                   dp[i][j + 1],       # insert
                                   dp[i + 1][j + 1])   # replace
    return dp[0][0]`,
  examples: [{ label: 'horse → ros', input: { word1: 'horse', word2: 'ros' } }, { label: 'intention', input: { word1: 'intent', word2: 'execut' } }],
  visualize(input) {
    const a = text(input, 'word1', 0, 7), b = text(input, 'word2', 0, 7)
    const m = a.length, n = b.length
    const dp: (number | string)[][] = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (j === n ? m - i : i === m ? n - j : '')))
    const { frames, push } = recorder()
    const snap = (note: string, line: number, tones: Record<string, Tone> = {}) => push({ note, line, grids: [{ label: 'dp[i][j] = edits for word1[i:] → word2[j:]', cells: dp, rowHead: [...a.split(''), '∅'], colHead: [...b.split(''), '∅'], tones }] })
    snap('Edges: turning a suffix into an empty string (or the other way round) costs its length.', 7)
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1]
        snap(`'${a[i]}' == '${b[j]}': free, copy the diagonal ${dp[i][j]}.`, 11, { [`${i},${j}`]: 'found', [`${i + 1},${j + 1}`]: 'compare' })
      } else {
        const del = dp[i + 1][j] as number, ins = dp[i][j + 1] as number, rep = dp[i + 1][j + 1] as number
        dp[i][j] = 1 + Math.min(del, ins, rep)
        const how = rep <= del && rep <= ins ? 'replace' : del <= ins ? 'delete' : 'insert'
        snap(`'${a[i]}' ≠ '${b[j]}': 1 + min(delete ${del}, insert ${ins}, replace ${rep}) = ${dp[i][j]} (${how}).`, 13, { [`${i},${j}`]: 'active', [`${i + 1},${j}`]: 'compare', [`${i},${j + 1}`]: 'compare', [`${i + 1},${j + 1}`]: 'compare' })
      }
    }
    snap(`Edit distance = ${dp[0][0]}.`, 16, { '0,0': 'found' })
    frames[frames.length - 1].vars = { result: dp[0][0] }
    return frames
  },
}
