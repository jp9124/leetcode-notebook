import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const moveZeroes: Problem = {
  id: 283,
  slug: 'move-zeroes',
  title: 'Move Zeroes',
  difficulty: 'Easy',
  category: 'Two Pointers',
  prompt: 'Move every 0 in `nums` to the end, in place, keeping the other numbers in their original order.',
  intuition: '`write` marks where the next non-zero belongs. `read` scans every element, and each non-zero gets swapped down to `write`. Everything before `write` is then the non-zeros in order, and the zeros collect behind them automatically.',
  steps: ['write = 0.', 'For each read index: if nums[read] is non-zero, swap it with nums[write] and advance write.', 'Zeros are left at the end once the scan finishes.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['Swapping (rather than just copying) means you don\'t need a second pass to fill in the zeros.', 'Order must be preserved, so swapping zeros with elements from the end is wrong.'],
  code: `def moveZeroes(nums):
    write = 0                          # next slot for a non-zero
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1`,
  examples: [
    { label: 'Classic', input: { nums: [0, 1, 0, 3, 12] } },
    { label: 'Leading zeros', input: { nums: [0, 0, 4, 0, 2, 7] } },
  ],
  visualize(input) {
    const a = [...numArray(input, 'nums', 1, 14)]
    const { frames, push } = recorder()
    let write = 0
    const view = (read: number, extra: Record<number, Tone> = {}) => ({
      values: [...a], pointers: { write: Math.min(write, a.length - 1), read },
      tones: { ...Object.fromEntries(a.map((_, i) => [i, i < write ? 'found' : 'muted'])), ...extra } as Record<number, Tone>,
    })
    push({ note: 'write marks the next slot for a non-zero.', line: 2, array: view(0), vars: { write } })
    for (let read = 0; read < a.length; read++) {
      if (a[read] !== 0) {
        [a[write], a[read]] = [a[read], a[write]]
        push({ note: write === read ? `${a[write]} is non-zero and already in place.` : `${a[write]} is non-zero: swap it down to position ${write}.`, line: 5, array: view(read, { [write]: 'active', [read]: 'compare' }), vars: { write, read } })
        write++
      } else push({ note: 'A zero: leave it, and it will drift to the back.', line: 4, array: view(read, { [read]: 'bad' }), vars: { write, read } })
    }
    push({ note: 'Every non-zero is at the front, in order. The zeros fill the back.', line: 3, array: { values: [...a], tones: Object.fromEntries(a.map((x, i) => [i, x ? 'found' : 'muted'])) as Record<number, Tone> }, vars: { result: JSON.stringify(a) } })
    return frames
  },
}
