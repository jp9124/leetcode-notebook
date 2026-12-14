import type { ArrayState, Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const rangeBitwiseAnd: Problem = {
  id: 201,
  slug: 'bitwise-and-of-numbers-range',
  title: 'Bitwise AND of Numbers Range',
  difficulty: 'Medium',
  category: 'Bit Manipulation',
  prompt: 'Return the bitwise AND of every integer in the range [left, right].',
  intuition: 'Any bit below the highest bit where left and right differ flips somewhere in the range, so it ANDs to 0. Only the common prefix of left and right survives. To find it, shift both right until they\'re equal, then shift the prefix back into place.',
  steps: ['While left < right: shift both right by 1 and count the shifts.', 'Return left << shift.'],
  time: 'O(log right)',
  space: 'O(1)',
  concepts: ['bit-manipulation'],
  pitfalls: ['Looping through the whole range is far too slow for right ≈ 2³¹.', 'Kernighan\'s variant also works: while right > left, right &= right − 1.'],
  code: `def rangeBitwiseAnd(left, right):
    shift = 0
    while left < right:                # strip bits until the prefixes agree
        left >>= 1
        right >>= 1
        shift += 1
    return left << shift`,
  examples: [
    { label: '5..7', input: { left: 5, right: 7 } },
    { label: '26..30', input: { left: 26, right: 30 } },
    { label: 'Huge range', input: { left: 1, right: 2147483647 } },
  ],
  visualize(input) {
    const left0 = integer(input, 'left', 0, 2147483647), right0 = integer(input, 'right', left0, 2147483647)
    const W = Math.max(1, right0.toString(2).length)
    const bits = (v: number, sh: number) => (v.toString(2).padStart(W - sh, '0') + ''.padEnd(sh, '·')).split('')
    const { frames, push } = recorder()
    let left = left0, right = right0, shift = 0
    const arrs = (): ArrayState[] => [{ label: `left >> ${shift} = ${left}`, values: bits(left, shift), tones: Object.fromEntries([...Array(shift).keys()].map((k) => [W - 1 - k, 'muted'])) }, { label: `right >> ${shift} = ${right}`, values: bits(right, shift), tones: Object.fromEntries([...Array(shift).keys()].map((k) => [W - 1 - k, 'muted'])) }]
    push({ note: 'Only the common binary prefix of left and right survives the AND.', line: 2, arrays: arrs(), vars: { shift } })
    while (left < right) { left = Math.floor(left / 2); right = Math.floor(right / 2); shift++; push({ note: `They still differ, so drop the lowest bit (shift = ${shift}).`, line: 6, arrays: arrs(), vars: { shift } }) }
    const res = left * 2 ** shift
    push({ note: `Common prefix ${left.toString(2)} followed by ${shift} zero${shift === 1 ? '' : 's'} = ${res}.`, line: 7, arrays: arrs(), vars: { shift, result: res } })
    return frames
  },
}
