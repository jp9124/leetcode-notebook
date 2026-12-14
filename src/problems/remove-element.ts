import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const removeElement: Problem = {
  id: 27,
  slug: 'remove-element',
  title: 'Remove Element',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Remove every occurrence of `val` from `nums` in place. The kept values must end up in the first k slots (in any order). Return k.',
  intuition: 'Use a read pointer and a write pointer. The loop reads every value, and k marks the next slot to write a kept value. Each value that isn\'t val is copied to nums[k]. The write pointer never passes the read pointer, so nothing unread is overwritten.',
  steps: ['k = 0.', 'For each x: if x != val, write nums[k] = x and k += 1.', 'Return k.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['Values past index k don\'t matter, so there\'s no need to clear them.', 'When val is rare, swapping each match with the last element saves writes, but it doesn\'t keep the order.'],
  code: `def removeElement(nums, val):
    k = 0                              # next slot for a kept value
    for x in nums:
        if x != val:
            nums[k] = x
            k += 1
    return k`,
  examples: [
    { label: 'Classic', input: { nums: [3, 2, 2, 3], val: 3 } },
    { label: 'Longer', input: { nums: [0, 1, 2, 2, 3, 0, 4, 2], val: 2 } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 0, 14), val = integer(input, 'val', -100, 100)
    const { frames, push } = recorder()
    let k = 0
    const snap = (note: string, line: number, r: number, hit?: boolean) => {
      const tones: Record<number, Tone> = {}
      for (let x = 0; x < k; x++) tones[x] = 'found'
      if (r >= 0 && r < nums.length) tones[r] = hit ? 'bad' : 'active'
      push({ note, line, array: { values: nums, tones, pointers: { k, ...(r >= 0 && r < nums.length ? { read: r } : {}) } }, vars: { k, val } })
    }
    snap('k marks where the next kept value goes.', 2, -1)
    nums.forEach((x, r) => {
      if (x !== val) { nums[k] = x; k++; snap(`${x} ≠ ${val}: keep it in slot ${k - 1}.`, 6, r) }
      else snap(`${x} == ${val}: skip it.`, 4, r, true)
    })
    snap(`The first ${k} slots hold the kept values.`, 7, -1)
    frames[frames.length - 1].vars = { k, result: k }
    return frames
  },
}
