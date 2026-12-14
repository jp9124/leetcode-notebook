import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

const PAIRS: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]

export const intToRoman: Problem = {
  id: 12,
  slug: 'integer-to-roman',
  title: 'Integer to Roman',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Convert an integer from 1 to 3999 into a Roman numeral.',
  intuition: 'Treat the subtractive pairs (CM, CD, XC, XL, IX, IV) as symbols of their own, giving 13 symbols. The greedy approach then works: repeatedly take the largest symbol that still fits and subtract its value. With the pairs in the table, greedy always produces the standard form. For example, 4 becomes IV, never IIII.',
  steps: ['List the 13 symbols from largest to smallest, including the subtractive pairs.', 'For each symbol: while num ≥ its value, append it and subtract the value.', 'Join the pieces.'],
  time: 'O(1): at most 15 symbols for any input up to 3999',
  space: 'O(1)',
  concepts: ['greedy'],
  pitfalls: ['Without the subtractive pairs in the table, greedy would write 4 as IIII.'],
  code: `def intToRoman(num):
    pairs = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'),
             (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
    out = []
    for v, sym in pairs:
        while num >= v:                # take the biggest symbol that fits
            out.append(sym)
            num -= v
    return ''.join(out)`,
  examples: [
    { label: '3749', input: { num: 3749 } },
    { label: '58', input: { num: 58 } },
    { label: '1994', input: { num: 1994 } },
  ],
  visualize(input) {
    let num = integer(input, 'num', 1, 3999)
    const { frames, push } = recorder()
    const out: string[] = []
    const table = (hot: number) => ({ label: 'symbols', values: PAIRS.map(([v, s]) => `${s}=${v}`), tones: { ...Object.fromEntries(PAIRS.map((_, x) => [x, x < hot ? 'muted' : 'default'])), [hot]: 'active' as const } })
    push({ note: `Convert ${num}. Use the largest symbol that fits, again and again.`, line: 4, array: table(0), vars: { num } })
    PAIRS.forEach(([v, sym], i) => {
      while (num >= v) {
        out.push(sym); num -= v
        push({ note: `${sym} (${v}) fits: append it. ${num} left.`, line: 8, array: table(i), aux: [{ kind: 'list', label: 'out', items: [...out] }], vars: { num } })
      }
    })
    push({ note: `Result: ${out.join('')}.`, line: 9, array: table(PAIRS.length - 1), aux: [{ kind: 'list', label: 'out', items: [...out] }], vars: { num, result: out.join('') } })
    return frames
  },
}
