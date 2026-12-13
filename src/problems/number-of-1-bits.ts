import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

const W = 12
const bits = (x: number) => Array.from({ length: W }, (_, i) => (x >> (W - 1 - i)) & 1)
const ones = (x: number, t: Tone) => Object.fromEntries(bits(x).map((b, i) => [i, b ? t : undefined]).filter(([, v]) => v)) as Record<number, Tone>

export const hammingWeight: Problem = {
  id: 191,
  slug: 'number-of-1-bits',
  title: 'Number of 1 Bits',
  difficulty: 'Easy',
  category: 'Binary',
  prompt: 'Given a positive integer `n`, return the number of 1 bits in its binary representation (its Hamming weight).',
  intuition: 'Subtracting 1 flips the lowest 1 bit to 0 and every 0 below it to 1. AND-ing that with n wipes out exactly that lowest 1. So `n &= n - 1` deletes one set bit per step, and the loop runs once per 1 bit instead of once per bit position.',
  steps: [
    'While n is non-zero: n &= n − 1, which removes the lowest set bit.',
    'Count how many times that happened.',
  ],
  time: 'O(k): k = the number of 1 bits (≤ 32)',
  space: 'O(1)',
  concepts: ['bit-manipulation'],
  pitfalls: ['The simpler loop (check n & 1, then shift right) also works, in O(32). In Python, bin(n).count("1") is the one-liner.'],
  code: `def hammingWeight(n):
    count = 0
    while n:
        n &= n - 1   # clear the lowest set bit
        count += 1
    return count`,
  examples: [
    { label: 'n = 11', input: { n: 11 } },
    { label: 'n = 128', input: { n: 128 } },
    { label: 'n = 2925', input: { n: 2925 } },
  ],
  visualize(input) {
    let n = integer(input, 'n', 1, 4095)
    const { frames, push } = recorder()
    let count = 0
    push({ note: `n = ${n} in binary.`, line: 2, arrays: [{ label: `n = ${n}`, values: bits(n), tones: ones(n, 'compare') }], vars: { count } })
    while (n) {
      const m = n - 1
      const low = n & -n
      const idx = W - 1 - Math.log2(low)
      push({ note: `n − 1 = ${m}: the lowest 1 (bit ${Math.log2(low)}) flipped to 0, and the zeros below it became 1s.`, line: 4, arrays: [{ label: `n = ${n}`, values: bits(n), tones: { ...ones(n, 'compare'), [idx]: 'bad' } }, { label: `n − 1 = ${m}`, values: bits(m), tones: ones(m, 'muted') }], vars: { count } })
      n &= m
      count++
      push({ note: `n & (n − 1) = ${n}: exactly one 1 is gone. count = ${count}.`, line: 5, arrays: [{ label: `n = ${n}`, values: bits(n), tones: { ...ones(n, 'compare'), [idx]: 'found' } }], vars: { count } })
    }
    push({ note: `n is 0. It had ${count} set bit${count === 1 ? '' : 's'}.`, line: 6, arrays: [{ label: 'n = 0', values: bits(0) }], vars: { result: count } })
    return frames
  },
}
