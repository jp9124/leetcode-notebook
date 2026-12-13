import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

const W = 8
const bits = (x: number) => Array.from({ length: W }, (_, i) => (x >> (W - 1 - i)) & 1)
const ones = (x: number, t: Tone) => Object.fromEntries(bits(x).map((b, i) => [i, b ? t : undefined]).filter(([, v]) => v)) as Record<number, Tone>

export const getSum: Problem = {
  id: 371,
  slug: 'sum-of-two-integers',
  title: 'Sum of Two Integers',
  difficulty: 'Medium',
  category: 'Binary',
  prompt: 'Return the sum of two integers `a` and `b` without using the operators `+` or `-`.',
  intuition: 'Adding in binary has two parts: the sum without carries, which is XOR (1+0 = 1, 1+1 = 0), and the carries themselves, which appear wherever both bits are 1 and move one place left: (a & b) << 1. Add those two the same way, and repeat until there is no carry left.',
  steps: [
    'carry = (a & b) << 1: the positions where both bits are 1 carry into the next bit.',
    'a = a ^ b: the sum ignoring carries.',
    'b = carry, and repeat while b is non-zero.',
  ],
  time: 'O(1): at most 32 rounds for 32-bit ints',
  space: 'O(1)',
  concepts: ['bit-manipulation'],
  pitfalls: [
    'Python ints have no fixed width, so a negative carry would loop forever. The 32-bit mask keeps it bounded. This demo sticks to small non-negative numbers so the bits fit on screen.',
  ],
  code: `def getSum(a, b):
    mask = 0xFFFFFFFF
    while b & mask:
        carry = (a & b) << 1
        a = a ^ b
        b = carry
    return a & mask if b > 0 else a`,
  examples: [
    { label: '5 + 3', input: { a: 5, b: 3 } },
    { label: '23 + 9', input: { a: 23, b: 9 } },
    { label: '1 + 127', input: { a: 1, b: 127 } },
  ],
  visualize(input) {
    let a = integer(input, 'a', 0, 127)
    let b = integer(input, 'b', 0, 127)
    const { frames, push } = recorder()
    const show = (carry?: number, note = '', line = 3) => push({
      note, line,
      arrays: [
        { label: `a = ${a}`, values: bits(a), tones: ones(a, 'compare') },
        { label: `b = ${b}`, values: bits(b), tones: ones(b, 'compare') },
        ...(carry !== undefined ? [{ label: `carry = (a & b) << 1 = ${carry}`, values: bits(carry), tones: ones(carry, 'active') }] : []),
      ],
      vars: { a, b },
    })
    show(undefined, `Add ${a} + ${b} using only bit operations.`, 2)
    while (b) {
      const carry = (a & b) << 1
      show(carry, `Both bits are 1 where a & b = ${a & b}. Those positions carry one place left: ${carry}.`, 4)
      const x = a ^ b
      push({ note: `a ^ b = ${x}: the sum without carries.`, line: 5, arrays: [{ label: `a = a ^ b = ${x}`, values: bits(x), tones: ones(x, 'found') }, { label: `carry = ${carry}`, values: bits(carry), tones: ones(carry, 'active') }], vars: { a: x, b } })
      a = x; b = carry
      show(undefined, b ? `b = carry = ${b}. Still a carry to add, so go round again.` : 'b = 0: no carries left.', 6)
    }
    push({ note: `Result: ${a}.`, line: 7, arrays: [{ label: `a = ${a}`, values: bits(a), tones: ones(a, 'found') }], vars: { result: a } })
    return frames
  },
}
