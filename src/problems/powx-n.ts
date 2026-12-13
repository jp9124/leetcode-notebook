import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const myPow: Problem = {
  id: 50,
  slug: 'powx-n',
  title: 'Pow(x, n)',
  difficulty: 'Medium',
  category: 'Math & Geometry',
  prompt: 'Implement pow(x, n), x raised to the integer power n.',
  intuition: 'Multiplying x by itself n times is O(n), which is too slow for n around 2³¹. Write n in binary instead: x¹³ = x⁸ · x⁴ · x¹ because 13 = 1101₂. Square x on every step (x, x², x⁴, x⁸, …) and multiply it into the result whenever the current bit of n is 1. For a negative n, compute (1/x)^|n|.',
  steps: ['n < 0 → x = 1/x, n = −n.', 'While n: if n & 1, result *= x. Then x *= x and n >>= 1.', 'Return result.'],
  time: 'O(log n)',
  space: 'O(1)',
  concepts: ['bit-manipulation', 'binary-search'],
  pitfalls: ['In languages with fixed-width integers, −(−2³¹) overflows. Python doesn\'t care.'],
  code: `def myPow(x, n):
    if n < 0:
        x, n = 1 / x, -n
    result = 1
    while n:
        if n & 1:                      # this bit's power is part of n
            result *= x
        x *= x                         # x, x², x⁴, x⁸, ...
        n >>= 1
    return result`,
  examples: [{ label: '2^10', input: { x: 2, n: 10 } }, { label: '2.1^3', input: { x: 2.1, n: 3 } }, { label: '2^-2', input: { x: 2, n: -2 } }, { label: '3^13', input: { x: 3, n: 13 } }],
  visualize(input) {
    let x = input?.x, n = input?.n
    if (typeof x !== 'number' || !isFinite(x) || Math.abs(x) > 100 || x === 0) throw new Error('"x" must be a non-zero number with |x| ≤ 100')
    if (!Number.isInteger(n) || Math.abs(n) > 2 ** 20) throw new Error('"n" must be an integer with |n| ≤ 2^20')
    const fmt = (v: number) => (Math.abs(v) >= 1e9 || (Math.abs(v) < 1e-5 && v !== 0) ? v.toExponential(4) : String(+v.toFixed(5)))
    const { frames, push } = recorder()
    let result = 1, power = 1
    const bits = () => (n ? n.toString(2).split('') : ['0'])
    const snap = (note: string, line: number) => push({ note, line, array: { label: 'n in binary (lowest bit at the right)', values: bits(), tones: n ? { [bits().length - 1]: n & 1 ? 'found' : 'muted' } : {} }, vars: { x: `${fmt(x)} (base^${power})`, n, result: fmt(result) } })
    if (n < 0) { x = 1 / x; n = -n; snap('n is negative, so use 1/x and |n|.', 3) }
    else snap(`Read n = ${n} in binary.`, 4)
    while (n) {
      if (n & 1) { result *= x; snap(`The low bit is 1: multiply in base^${power}. result = ${fmt(result)}.`, 7) }
      else snap(`The low bit is 0: skip base^${power}.`, 6)
      x *= x; power *= 2; n = Math.floor(n / 2)
      if (n) snap(`Square x: now base^${power}. Shift n to ${n}.`, 9)
    }
    snap(`result = ${fmt(result)}.`, 10)
    frames[frames.length - 1].vars = { result: fmt(result) }
    return frames
  },
}
