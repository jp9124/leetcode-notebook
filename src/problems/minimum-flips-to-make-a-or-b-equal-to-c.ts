import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const minFlips: Problem = {
  id: 1318,
  slug: 'minimum-flips-to-make-a-or-b-equal-to-c',
  title: 'Minimum Flips to Make a OR b Equal to c',
  difficulty: 'Medium',
  category: 'Bit Manipulation',
  prompt: 'Return the minimum number of single-bit flips in `a` and `b` needed to make `a | b == c`.',
  intuition: 'OR works on each bit position separately, so handle the bits one at a time from the lowest. If c\'s bit is 0, both a\'s and b\'s bits must be 0, which costs one flip for each 1. If c\'s bit is 1, at least one of them must be 1: free if either already is, one flip if both are 0.',
  steps: ['While any of a, b or c is nonzero, read the low bits x, y, z.', 'If z == 0: flips += x + y. If z == 1 and x == y == 0: flips += 1.', 'Shift all three right by 1.'],
  time: 'O(log max(a, b, c))',
  space: 'O(1)',
  concepts: ['bit-manipulation'],
  pitfalls: ['When c\'s bit is 0 and both a and b have a 1 there, that costs 2 flips, not 1.', 'A shortcut: popcount((a | b) ^ c) + popcount(a & b & ~c).'],
  code: `def minFlips(a, b, c):
    flips = 0
    while a or b or c:
        x, y, z = a & 1, b & 1, c & 1
        if z == 0:
            flips += x + y              # both bits must become 0
        elif x == 0 and y == 0:
            flips += 1                  # need at least one 1
        a, b, c = a >> 1, b >> 1, c >> 1
    return flips`,
  examples: [
    { label: '2, 6 → 5', input: { a: 2, b: 6, c: 5 } },
    { label: '4, 2 → 7', input: { a: 4, b: 2, c: 7 } },
    { label: 'Already equal', input: { a: 1, b: 2, c: 3 } },
  ],
  visualize(input) {
    const a = integer(input, 'a', 0, 1023), b = integer(input, 'b', 0, 1023), c = integer(input, 'c', 0, 1023)
    const { frames, push } = recorder()
    const W = Math.max(1, (a | b | c).toString(2).length)
    const bits = (v: number) => v.toString(2).padStart(W, '0').split('').map(Number)
    let flips = 0
    const snap = (note: string, line: number, k: number, bad: Tone = 'active') => {
      const col = W - 1 - k
      const t = (): Record<number, Tone> => {
        const r: Record<number, Tone> = {}
        for (let i = 0; i < W; i++) r[i] = i > col ? 'muted' : 'default' as Tone
        if (k >= 0 && k < W) r[col] = bad
        return r
      }
      push({ note, line, arrays: [{ label: `a = ${a}`, values: bits(a), tones: t() }, { label: `b = ${b}`, values: bits(b), tones: t() }, { label: `c = ${c}`, values: bits(c), tones: t() }], vars: { bit: k, flips } })
    }
    snap(`Compare a | b with c one bit at a time, starting from the lowest.`, 2, -1)
    for (let k = 0; k < W; k++) {
      const x = (a >> k) & 1, y = (b >> k) & 1, z = (c >> k) & 1
      if (z === 0) {
        flips += x + y
        snap(x + y ? `Bit ${k}: c has 0, so turn off ${x + y === 2 ? 'both 1s' : 'the 1'}: +${x + y}.` : `Bit ${k}: c has 0 and so do a and b. Nothing to do.`, 6, k, x + y ? 'bad' : 'found')
      } else if (!x && !y) {
        flips += 1
        snap(`Bit ${k}: c has 1, but a and b are both 0. Flip one of them: +1.`, 8, k, 'bad')
      } else snap(`Bit ${k}: c has 1, and a or b already supplies it.`, 5, k, 'found')
    }
    push({ ...frames[frames.length - 1], note: `${flips} flip${flips === 1 ? '' : 's'} in total.`, line: 10, vars: { flips, result: flips } })
    return frames
  },
}
