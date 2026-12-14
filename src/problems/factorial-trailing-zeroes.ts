import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const trailingZeroes: Problem = {
  id: 172,
  slug: 'factorial-trailing-zeroes',
  title: 'Factorial Trailing Zeroes',
  difficulty: 'Medium',
  category: 'Math',
  prompt: 'Return the number of trailing zeroes in n!.',
  intuition: 'Each trailing zero comes from a factor of 10 = 2 × 5. Factors of 2 are far more common, so count the factors of 5. The multiples of 5 up to n each contribute one, multiples of 25 contribute a second, multiples of 125 a third, and so on. That gives n//5 + n//25 + n//125 + …, which is computed by repeatedly dividing n by 5.',
  steps: ['count = 0.', 'While n > 0: n //= 5, count += n.', 'Return count.'],
  time: 'O(log₅ n)',
  space: 'O(1)',
  concepts: ['enumerate'],
  pitfalls: ['Computing n! overflows almost immediately.', 'Counting only n // 5 misses the extra 5s in 25, 125 and so on.'],
  code: `def trailingZeroes(n):
    count = 0
    while n:
        n //= 5                        # multiples of 5, then 25, 125, ...
        count += n
    return count`,
  examples: [
    { label: '5!', input: { n: 5 } },
    { label: '30!', input: { n: 30 } },
    { label: '100!', input: { n: 100 } },
  ],
  visualize(input) {
    const n0 = integer(input, 'n', 0, 10000)
    const { frames, push } = recorder()
    let n = n0, count = 0, p = 5
    const terms: string[] = []
    push({ note: `Count the factors of 5 in 1 × 2 × … × ${n0}.`, line: 2, vars: { n, count } })
    while (n) {
      n = Math.floor(n / 5); count += n
      terms.push(`${n0}//${p} = ${n}`)
      push({ note: `${n} number${n === 1 ? '' : 's'} up to ${n0} ${n === 1 ? 'is a multiple' : 'are multiples'} of ${p}, each adding another 5. count = ${count}.`, line: 5, aux: [{ kind: 'list', label: 'terms', items: [...terms], hot: [terms.length - 1] }], vars: { n, count } })
      p *= 5
    }
    push({ note: `${n0}! ends in ${count} zero${count === 1 ? '' : 's'}.`, line: 6, aux: [{ kind: 'list', label: 'terms', items: terms }], vars: { result: count } })
    return frames
  },
}
