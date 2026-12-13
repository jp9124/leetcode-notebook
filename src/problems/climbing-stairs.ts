import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const climbStairs: Problem = {
  id: 70,
  slug: 'climbing-stairs',
  title: 'Climbing Stairs',
  difficulty: 'Easy',
  category: 'Dynamic Programming',
  prompt: 'You climb a staircase of `n` steps, taking 1 or 2 steps at a time. In how many distinct ways can you reach the top?',
  intuition: 'The last move onto step i comes from step i−1 (a 1-step) or from step i−2 (a 2-step). So ways(i) = ways(i−1) + ways(i−2): the Fibonacci recurrence. Each value only needs the previous two, so two variables are enough.',
  steps: [
    'Base cases: 1 way to reach step 1, 2 ways to reach step 2.',
    'For steps 3..n: next = a + b, then shift the pair forward.',
    'b ends up holding ways(n).',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['dynamic-programming'],
  pitfalls: ['Plain recursion without memoisation is O(2ⁿ), because it recomputes the same steps over and over.'],
  code: `def climbStairs(n):
    if n <= 2:
        return n
    a, b = 1, 2  # ways to reach step 1, step 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
  examples: [
    { label: 'n = 5', input: { n: 5 } },
    { label: 'n = 8', input: { n: 8 } },
    { label: 'n = 2', input: { n: 2 } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 1, 14)
    const { frames, push } = recorder()
    const ways: (number | null)[] = Array(n).fill(null)
    const steps = Array.from({ length: n }, (_, i) => `step ${i + 1}`)
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'ways to reach', values: ways, hot, index: steps.map((_, i) => i + 1) })
    if (n <= 2) {
      ways[n - 1] = n
      push({ note: `n = ${n} is a base case: ${n} way${n > 1 ? 's' : ''}.`, line: 3, aux: [row(n - 1)], vars: { result: n } })
      return frames
    }
    ways[0] = 1; ways[1] = 2
    push({ note: 'Step 1: one way (1). Step 2: two ways (1+1 or 2).', line: 4, aux: [row(1)], vars: { a: 1, b: 2 } })
    let a = 1, b = 2
    for (let i = 3; i <= n; i++) {
      ;[a, b] = [b, a + b]
      ways[i - 1] = b
      push({ note: `Step ${i} = step ${i - 1} (${a}) + step ${i - 2} (${b - a}) = ${b}.`, line: 6, aux: [row(i - 1)], vars: { a, b } })
    }
    push({ note: `${b} ways to reach step ${n}.`, line: 7, aux: [row(n - 1)], vars: { result: b } })
    return frames
  },
}
