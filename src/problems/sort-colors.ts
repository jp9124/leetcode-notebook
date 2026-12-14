import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const sortColors: Problem = {
  id: 75,
  slug: 'sort-colors',
  title: 'Sort Colors',
  difficulty: 'Medium',
  category: 'Two Pointers',
  prompt: 'Sort an array of 0s, 1s and 2s (red, white, blue) in place, in one pass, without a library sort.',
  intuition: 'This is the Dutch national flag partition. Keep three regions: [0, lo) holds 0s, [lo, i) holds 1s, and (hi, end] holds 2s, with [i, hi] still unknown. Look at nums[i]. A 0 swaps down to lo, and both pointers advance. A 2 swaps up to hi and hi shrinks, but i stays, because the value swapped in hasn\'t been checked yet. A 1 is already in its region, so i advances.',
  steps: ['lo = i = 0, hi = n − 1.', 'While i ≤ hi: on 0, swap with lo and advance both. On 2, swap with hi and decrement hi. On 1, advance i.'],
  time: 'O(n), one pass',
  space: 'O(1)',
  concepts: ['two-pointers', 'sorting'],
  pitfalls: ['After swapping with hi, don\'t advance i, because the new nums[i] hasn\'t been examined.', 'Counting sort (count each colour, then rewrite) is simpler but takes two passes.'],
  code: `def sortColors(nums):
    lo, i, hi = 0, 0, len(nums) - 1
    while i <= hi:
        if nums[i] == 0:
            nums[lo], nums[i] = nums[i], nums[lo]
            lo += 1; i += 1
        elif nums[i] == 2:
            nums[hi], nums[i] = nums[i], nums[hi]
            hi -= 1                    # don't advance i: the swapped-in value is unchecked
        else:
            i += 1`,
  examples: [
    { label: 'Mixed', input: { nums: [2, 0, 2, 1, 1, 0] } },
    { label: 'Short', input: { nums: [2, 0, 1] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    if (nums.some((x) => x !== 0 && x !== 1 && x !== 2)) throw new Error('values must be 0, 1 or 2')
    const { frames, push } = recorder()
    let lo = 0, i = 0, hi = nums.length - 1
    const snap = (note: string, line: number, hot: number[] = []) => {
      const tones: Record<number, Tone> = {}
      nums.forEach((_, x) => { tones[x] = (x < lo ? 'bad' : x < i ? 'default' : x > hi ? 'compare' : 'muted') as Tone })
      hot.forEach((h) => (tones[h] = 'active'))
      push({ note, line, array: { values: nums, tones, pointers: { lo, i, ...(hi >= 0 ? { hi } : {}) } } })
    }
    snap('Regions: 0s before lo, 1s from lo to i, 2s after hi. The grey cells are still unknown.', 2)
    while (i <= hi) {
      if (nums[i] === 0) { [nums[lo], nums[i]] = [nums[i], nums[lo]]; snap(`0: swap it down to lo = ${lo}.`, 5, [lo, i]); lo++; i++ }
      else if (nums[i] === 2) { [nums[hi], nums[i]] = [nums[i], nums[hi]]; snap(`2: swap it up to hi = ${hi}. Don't advance i, because the swapped-in value is unchecked.`, 8, [hi, i]); hi-- }
      else { snap('1: it\'s already in the middle region.', 11, [i]); i++ }
    }
    snap('i passed hi: sorted.', 3)
    frames[frames.length - 1].vars = { result: JSON.stringify(nums) }
    return frames
  },
}
