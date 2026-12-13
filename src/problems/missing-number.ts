import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const missingNumber: Problem = {
  id: 268,
  slug: 'missing-number',
  title: 'Missing Number',
  difficulty: 'Easy',
  category: 'Binary',
  prompt: '`nums` holds n distinct numbers taken from 0..n, so exactly one is missing. Return it in O(n) time and O(1) space.',
  intuition: 'XOR every index 0..n together with every value. Each number that is present appears twice (once as an index, once as a value) and cancels, since a ^ a = 0. The only survivor is the missing number. Seeding x with n covers the one index the loop never reaches.',
  steps: [
    'x = n (the extra index).',
    'For each i, n: x ^= i ^ n.',
    'Everything paired cancels; x is the missing number.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['bit-manipulation', 'enumerate'],
  pitfalls: ['The sum formula n(n+1)/2 − sum(nums) also works. In languages with fixed-size ints it can overflow, which XOR never does.'],
  code: `def missingNumber(nums):
    x = len(nums)
    for i, n in enumerate(nums):
        x ^= i ^ n
    return x`,
  examples: [
    { label: 'Classic', input: { nums: [3, 0, 1] } },
    { label: 'Longer', input: { nums: [9, 6, 4, 2, 3, 5, 7, 0, 1] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    const n = nums.length
    if (new Set(nums).size !== n || nums.some((v) => !Number.isInteger(v) || v < 0 || v > n)) throw new Error(`nums must be distinct integers from 0..${n}`)
    const { frames, push } = recorder()
    const bag: Record<number, number> = { [n]: 1 }
    const bagView = () => {
      const keys = Array.from({ length: n + 1 }, (_, k) => k)
      return { kind: 'row' as const, label: 'times each value was XOR-ed in (pairs cancel)', values: keys.map((k) => bag[k] ?? 0), index: keys }
    }
    let x = n
    const bin = (v: number) => v.toString(2)
    push({ note: `x = ${n} (the index the loop never reaches).`, line: 2, array: { values: nums }, aux: [bagView()], vars: { x, 'x (bin)': bin(x) } })
    for (let i = 0; i < n; i++) {
      x ^= i ^ nums[i]
      bag[i] = (bag[i] ?? 0) + 1
      bag[nums[i]] = (bag[nums[i]] ?? 0) + 1
      const tones: Record<number, Tone> = {}
      for (let k = 0; k < i; k++) tones[k] = 'muted'
      tones[i] = 'active'
      push({ note: `XOR in index ${i} and value ${nums[i]}. x = ${x}.`, line: 4, array: { values: nums, tones, pointers: { i } }, aux: [bagView()], vars: { x, 'x (bin)': bin(x) } })
    }
    push({ note: `Every value except ${x} was XOR-ed an even number of times and cancelled. Missing: ${x}.`, line: 5, array: { values: nums }, aux: [bagView()], vars: { result: x } })
    return frames
  },
}
