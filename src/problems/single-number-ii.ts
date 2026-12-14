import type { ArrayState, Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const singleNumberII: Problem = {
  id: 137,
  slug: 'single-number-ii',
  title: 'Single Number II',
  difficulty: 'Medium',
  category: 'Bit Manipulation',
  prompt: 'Every element appears three times except one, which appears once. Find it in O(n) time and O(1) space.',
  intuition: 'Look at each bit position separately. Counting how many numbers have that bit set, mod 3, wipes out every tripled number and leaves only the single number\'s bit. Two bitmasks track that count for all 32 positions at once: a bit in `ones` means count ≡ 1 at that position, and a bit in `twos` means count ≡ 2. The update rules form a 0 → 1 → 2 → 0 counter for every bit in parallel. At the end, `ones` holds exactly the single number.',
  steps: ['ones = twos = 0.', 'For each x: ones = (ones ^ x) & ~twos, then twos = (twos ^ x) & ~ones.', 'Return ones.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['bit-manipulation'],
  pitfalls: ['The order matters. `twos` uses the newly updated `ones`.', 'The simpler alternative: for each of 32 bits, sum that bit over all numbers mod 3, then rebuild the number. Handle the sign bit carefully in languages with fixed-width ints.'],
  code: `def singleNumber(nums):
    ones = twos = 0                    # bits seen once / twice (mod 3)
    for x in nums:
        ones = (ones ^ x) & ~twos
        twos = (twos ^ x) & ~ones
    return ones`,
  examples: [
    { label: 'Short', input: { nums: [2, 2, 3, 2] } },
    { label: 'Longer', input: { nums: [0, 1, 0, 1, 0, 1, 99] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 13)
    if (nums.some((x) => x < 0 || x > 255)) throw new Error('use values from 0 to 255 for the bit display')
    const { frames, push } = recorder()
    const W = Math.max(1, ...nums.map((x) => x.toString(2).length))
    const bits = (v: number) => v.toString(2).padStart(W, '0').split('').map(Number)
    let ones = 0, twos = 0
    const arrs = (x: number): ArrayState[] => [{ label: `x = ${x}`, values: bits(x), tones: Object.fromEntries(bits(x).map((b, k) => [k, b ? 'active' : 'muted'])) }, { label: `ones = ${ones}`, values: bits(ones), tones: Object.fromEntries(bits(ones).map((b, k) => [k, b ? 'found' : 'muted'])) }, { label: `twos = ${twos}`, values: bits(twos), tones: Object.fromEntries(bits(twos).map((b, k) => [k, b ? 'compare' : 'muted'])) }]
    nums.forEach((x, i) => {
      ones = (ones ^ x) & ~twos
      twos = (twos ^ x) & ~ones
      push({ note: `Add ${x}. In each bit column, the count mod 3 moves 0 → 1 (ones) → 2 (twos) → 0.`, line: 5, arrays: arrs(x), array: { label: 'nums', values: nums, tones: { [i]: 'active' } }, vars: { ones, twos } })
    })
    push({ note: `The tripled numbers cancel out. ones = ${ones} is the single number.`, line: 6, arrays: arrs(0).slice(1), vars: { result: ones } })
    return frames
  },
}
