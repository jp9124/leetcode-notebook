import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const reverseInteger: Problem = {
  id: 7,
  slug: 'reverse-integer',
  title: 'Reverse Integer',
  difficulty: 'Medium',
  category: 'Bit Manipulation',
  prompt: 'Reverse the digits of a signed 32-bit integer. Return 0 if the result overflows the 32-bit range.',
  intuition: 'Pop digits off the end with % 10 and push them onto the result with * 10 + digit. Handle the sign separately. Python integers never overflow, so check the range once at the end. In C++ or Java you would have to check before each multiplication.',
  steps: ['Record the sign and work with |x|.', 'rev = rev·10 + x % 10, then x //= 10, until x is 0.', 'Restore the sign and range-check.'],
  time: 'O(log |x|)',
  space: 'O(1)',
  concepts: ['enumerate'],
  pitfalls: ['Python\'s % on negative numbers differs from C\'s. Working with abs(x) avoids that.', 'In fixed-width languages, check rev > (2³¹ − 1) // 10 before multiplying.'],
  code: `def reverse(x):
    sign = -1 if x < 0 else 1
    x, rev = abs(x), 0
    while x:
        rev = rev * 10 + x % 10        # pop the last digit and push it
        x //= 10
    rev *= sign
    return rev if -2**31 <= rev <= 2**31 - 1 else 0`,
  examples: [{ label: '123', input: { x: 123 } }, { label: '-120', input: { x: -120 } }, { label: 'Overflow', input: { x: 1534236469 } }],
  visualize(input) {
    const x0 = integer(input, 'x', -(2 ** 31), 2 ** 31 - 1)
    const sign = x0 < 0 ? -1 : 1
    let x = Math.abs(x0), rev = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number) => push({ note, line, arrays: [{ label: 'x', values: x ? String(x).split('') : ['·'], tones: x ? { [String(x).length - 1]: 'active' } : {} }, { label: 'rev', values: rev ? String(rev).split('') : ['0'] }], vars: { sign } })
    snap(`The sign is ${sign < 0 ? 'negative' : 'positive'}. Reverse ${Math.abs(x0)}.`, 3)
    while (x) {
      const d = x % 10
      rev = rev * 10 + d; x = Math.floor(x / 10)
      snap(`Pop ${d} from x and push it onto rev.`, 5)
    }
    rev *= sign
    const ok = rev >= -(2 ** 31) && rev <= 2 ** 31 - 1
    snap(ok ? `${rev} fits in 32 bits.` : `${rev} is outside the 32-bit range, so return 0.`, 8)
    frames[frames.length - 1].vars = { result: ok ? rev : 0 }
    return frames
  },
}
