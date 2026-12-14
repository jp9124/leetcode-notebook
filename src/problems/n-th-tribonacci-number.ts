import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const tribonacci: Problem = {
  id: 1137,
  slug: 'n-th-tribonacci-number',
  title: 'N-th Tribonacci Number',
  difficulty: 'Easy',
  category: 'DP - 1D',
  prompt: 'T₀ = 0, T₁ = 1, T₂ = 1, and Tₙ₊₃ = Tₙ + Tₙ₊₁ + Tₙ₊₂. Return Tₙ.',
  intuition: 'This is Fibonacci with three terms instead of two. Each value depends only on the previous three, so instead of a dp array keep a sliding window (a, b, c) and shift it forward n − 2 times.',
  steps: ['Handle n = 0.', 'a, b, c = T₀, T₁, T₂.', 'Repeat n − 2 times: (a, b, c) ← (b, c, a + b + c). Return c.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['dynamic-programming'],
  pitfalls: ['A plain recursive version recomputes the same terms exponentially many times. Use memoization or iterate bottom-up.', 'n = 1 and n = 2 both return 1: the loop runs zero times and c starts at 1.'],
  code: `def tribonacci(n):
    if n == 0:
        return 0
    a, b, c = 0, 1, 1                  # T0, T1, T2
    for _ in range(n - 2):
        a, b, c = b, c, a + b + c      # slide the window of three
    return c`,
  examples: [
    { label: 'n = 4', input: { n: 4 } },
    { label: 'n = 10', input: { n: 10 } },
    { label: 'n = 0', input: { n: 0 } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 0, 25)
    const { frames, push } = recorder()
    const T = [0, 1, 1]
    const arr = (hi: number, win = true) => {
      const tones: Record<number, Tone> = {}
      for (let i = 0; i < T.length; i++) tones[i] = win && i >= hi - 2 && i <= hi ? (i === hi ? 'active' : 'compare') : 'muted'
      return { label: 'T', values: T.slice(0, Math.max(hi + 1, 1)), tones }
    }
    if (n === 0) { push({ note: 'T₀ = 0.', line: 3, array: { label: 'T', values: [0], tones: { 0: 'found' } }, vars: { result: 0 } }); return frames }
    push({ note: 'Start with the window (a, b, c) = (T₀, T₁, T₂) = (0, 1, 1).', line: 4, array: arr(2), vars: { a: 0, b: 1, c: 1 } })
    for (let i = 3; i <= n; i++) {
      T.push(T[i - 1] + T[i - 2] + T[i - 3])
      push({ note: `T${i} = ${T[i - 3]} + ${T[i - 2]} + ${T[i - 1]} = ${T[i]}. Slide the window forward.`, line: 6, array: arr(i), vars: { a: T[i - 2], b: T[i - 1], c: T[i] } })
    }
    const fin = arr(Math.max(n, 2))
    fin.values = T.slice(0, n + 1); fin.tones = { [n]: 'found' }
    push({ note: `T${n} = ${T[n]}.`, line: 7, array: fin, vars: { result: T[n] } })
    return frames
  },
}
