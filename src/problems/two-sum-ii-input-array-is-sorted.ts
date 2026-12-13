import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const twoSumSorted: Problem = {
  id: 167,
  slug: 'two-sum-ii-input-array-is-sorted',
  title: 'Two Sum II - Input Array Is Sorted',
  difficulty: 'Medium',
  category: 'Two Pointers',
  prompt: '`numbers` is sorted in ascending order. Return the 1-indexed positions of the two numbers that add up to `target`, using only O(1) extra space.',
  intuition: 'Sorted order replaces the hash map. Start with the smallest and largest numbers. If their sum is too small, the only way to grow it is to move the left pointer right. If it is too big, move the right pointer left. Each step permanently rules out one number.',
  steps: ['l = 0, r = n − 1.', 'sum == target → done.', 'sum < target → l += 1; sum > target → r −= 1.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['The answer is 1-indexed.', 'Why it is safe: if sum < target, numbers[l] can\'t pair with anything, because even the largest remaining partner is too small.'],
  code: `def twoSum(numbers, target):
    l, r = 0, len(numbers) - 1
    while l < r:
        s = numbers[l] + numbers[r]
        if s == target:
            return [l + 1, r + 1]      # 1-indexed
        if s < target:
            l += 1
        else:
            r -= 1`,
  examples: [
    { label: 'Classic', input: { numbers: [2, 7, 11, 15], target: 9 } },
    { label: 'Middle', input: { numbers: [1, 3, 4, 5, 7, 10, 11], target: 9 } },
  ],
  visualize(input) {
    const a = numArray(input, 'numbers', 2)
    const target = Number(input.target)
    if (!Number.isFinite(target)) throw new Error('"target" must be a number')
    if (a.some((x, i) => i && x < a[i - 1])) throw new Error('numbers must be sorted')
    const { frames, push } = recorder()
    let l = 0, r = a.length - 1
    const snap = (note: string, line: number, t: Tone = 'active') => push({ note, line, array: { values: a, pointers: { l, r }, window: [l, r], tones: { [l]: t, [r]: t } }, vars: { target } })
    snap('Start at both ends.', 2)
    while (l < r) {
      const s = a[l] + a[r]
      if (s === target) { snap(`${a[l]} + ${a[r]} = ${target}. Found it!`, 6, 'found'); frames[frames.length - 1].vars = { result: `[${l + 1}, ${r + 1}]` }; return frames }
      if (s < target) { snap(`${a[l]} + ${a[r]} = ${s} < ${target}: too small, so move l right.`, 8, 'compare'); l++ }
      else { snap(`${a[l]} + ${a[r]} = ${s} > ${target}: too big, so move r left.`, 10, 'compare'); r-- }
    }
    snap('No pair found.', 3)
    frames[frames.length - 1].vars = { result: 'None' }
    return frames
  },
}
