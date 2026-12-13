import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const singleNumber: Problem = {
  id: 136,
  slug: 'single-number',
  title: 'Single Number',
  difficulty: 'Easy',
  category: 'Bit Manipulation',
  prompt: 'Every element appears twice except one. Find that one in O(n) time and O(1) extra space.',
  intuition: 'XOR is commutative and associative, a ^ a = 0 and a ^ 0 = a. XOR everything together. The order doesn\'t matter, so each pair cancels to 0 and only the single number survives.',
  steps: ['x = 0.', 'x ^= every element.', 'Return x.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['bit-manipulation'],
  code: `def singleNumber(nums):
    x = 0
    for n in nums:
        x ^= n                         # pairs cancel: a ^ a = 0
    return x`,
  examples: [{ label: '4 1 2 1 2', input: { nums: [4, 1, 2, 1, 2] } }, { label: 'Scrambled', input: { nums: [7, 3, 5, 3, 7] } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 11)
    if (nums.some((v) => v < 0 || v > 255)) throw new Error('keep values in 0..255 so the bits fit')
    const W = Math.max(1, ...nums.map((v) => v.toString(2).length))
    const bin = (v: number) => v.toString(2).padStart(W, '0').split('')
    let x = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i?: number) => push({ note, line, array: { values: nums, tones: i !== undefined ? { [i]: 'active' as Tone } : {} }, arrays: [...(i !== undefined ? [{ label: `n = ${nums[i]}`, values: bin(nums[i]) }] : []), { label: `x = ${x}`, values: bin(x), tones: Object.fromEntries(bin(x).map((b, k) => [k, b === '1' ? 'found' : 'muted'] as [number, Tone])) }] })
    snap('x starts at 0.', 2)
    nums.forEach((n, i) => { x ^= n; snap(`x ^= ${n}: each bit flips where n has a 1. x = ${x}.`, 4, i) })
    snap(`Every pair cancelled. ${x} is the single one.`, 5)
    frames[frames.length - 1].vars = { result: x }
    return frames
  },
}
