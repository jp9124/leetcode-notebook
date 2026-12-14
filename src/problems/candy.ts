import type { ArrayState, Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const candy: Problem = {
  id: 135,
  slug: 'candy',
  title: 'Candy',
  difficulty: 'Hard',
  category: 'Array / String',
  prompt: 'Children stand in a line with ratings. Each child gets at least one candy, and a child with a higher rating than a neighbour must get more candy than that neighbour. Return the minimum total.',
  intuition: 'Split the rule into two separate constraints. Left-to-right: if a child out-rates the child on their left, they need one more than the left child. One forward pass satisfies all of those minimally. Right-to-left: the same with the right neighbour. A backward pass raises counts where needed, taking the max so the forward constraint isn\'t undone. Every count ends at the smallest value that meets both.',
  steps: ['Give everyone 1.', 'Forward pass: if ratings[i] > ratings[i − 1], set c[i] = c[i − 1] + 1.', 'Backward pass: if ratings[i] > ratings[i + 1], set c[i] = max(c[i], c[i + 1] + 1).', 'Return the sum.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['greedy', 'prefix-suffix'],
  pitfalls: ['Equal ratings impose no constraint, so neighbours with the same rating can get different amounts.', 'Use max in the backward pass. Overwriting would break the forward constraint.'],
  code: `def candy(ratings):
    n = len(ratings)
    c = [1] * n
    for i in range(1, n):              # left neighbour rule
        if ratings[i] > ratings[i - 1]:
            c[i] = c[i - 1] + 1
    for i in range(n - 2, -1, -1):     # right neighbour rule
        if ratings[i] > ratings[i + 1]:
            c[i] = max(c[i], c[i + 1] + 1)
    return sum(c)`,
  examples: [
    { label: 'Valley', input: { ratings: [1, 0, 2] } },
    { label: 'Equal', input: { ratings: [1, 2, 2] } },
    { label: 'Peak', input: { ratings: [1, 3, 4, 5, 2] } },
  ],
  visualize(input) {
    const r = numArray(input, 'ratings', 1, 12)
    const n = r.length
    const { frames, push } = recorder()
    const c = new Array(n).fill(1)
    const arrs = (i: number, j: number, changed: boolean): ArrayState[] => [
      { label: 'ratings', values: r, tones: i >= 0 ? { [i]: 'active', [j]: 'compare' } : {} },
      { label: 'candy', values: [...c], tones: i >= 0 ? { [i]: changed ? 'found' : 'active', [j]: 'compare' } : {} },
    ]
    push({ note: 'Every child starts with 1 candy.', line: 3, arrays: arrs(-1, -1, false), vars: { total: n } })
    for (let i = 1; i < n; i++) if (r[i] > r[i - 1]) { c[i] = c[i - 1] + 1; push({ note: `${r[i]} > the left neighbour's ${r[i - 1]}, so child ${i} gets ${c[i]}.`, line: 6, arrays: arrs(i, i - 1, true) }) }
    for (let i = n - 2; i >= 0; i--) if (r[i] > r[i + 1]) {
      const need = c[i + 1] + 1, changed = need > c[i]
      c[i] = Math.max(c[i], need)
      push({ note: changed ? `${r[i]} > the right neighbour's ${r[i + 1]}, so raise child ${i} to ${c[i]}.` : `${r[i]} > the right neighbour's ${r[i + 1]}, but child ${i} already has ${c[i]} ≥ ${need}.`, line: 9, arrays: arrs(i, i + 1, changed) })
    }
    const total = c.reduce((a, b) => a + b, 0)
    push({ note: `Total candy: ${total}.`, line: 10, arrays: arrs(-1, -1, false), vars: { total, result: total } })
    return frames
  },
}
