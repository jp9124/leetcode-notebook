import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const rotateArray: Problem = {
  id: 189,
  slug: 'rotate-array',
  title: 'Rotate Array',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Rotate `nums` to the right by `k` steps, in place.',
  intuition: 'After rotating, the last k values come first, still in their original order, followed by the rest. Reversing the whole array puts those blocks in the right positions, but each block ends up backwards. Reversing each block again fixes that. Three reversals give O(n) time and O(1) extra space.',
  steps: ['k %= n, since rotating by n changes nothing.', 'Reverse the whole array.', 'Reverse the first k values, then the remaining n − k.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['k can be larger than n. Reduce it with k %= n first.', 'Python\'s `nums[:] = nums[-k:] + nums[:-k]` is concise, but it uses O(n) extra space.'],
  code: `def rotate(nums, k):
    n = len(nums)
    k %= n
    def reverse(lo, hi):
        while lo < hi:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo, hi = lo + 1, hi - 1
    reverse(0, n - 1)                  # whole array
    reverse(0, k - 1)                  # first k
    reverse(k, n - 1)                  # the rest`,
  examples: [
    { label: 'k = 3', input: { nums: [1, 2, 3, 4, 5, 6, 7], k: 3 } },
    { label: 'k = 2', input: { nums: [-1, -100, 3, 99], k: 2 } },
    { label: 'k > n', input: { nums: [1, 2, 3], k: 4 } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 12)
    const n = nums.length
    let k = integer(input, 'k', 0, 100)
    const { frames, push } = recorder()
    k %= n
    push({ note: `k mod n = ${k}.`, line: 3, array: { values: nums }, vars: { k } })
    const rev = (lo: number, hi: number, line: number, label: string) => {
      const tones = (a: number, b: number): Record<number, Tone> => { const t: Record<number, Tone> = {}; for (let x = lo; x <= hi; x++) t[x] = 'compare'; t[a] = 'active'; t[b] = 'active'; return t }
      if (lo >= hi) { push({ note: `${label}: nothing to reverse.`, line, array: { values: nums }, vars: { k } }); return }
      push({ note: `Reverse ${label} (indices ${lo}…${hi}).`, line, array: { values: nums, tones: tones(lo, hi) }, vars: { k } })
      while (lo < hi) {
        ;[nums[lo], nums[hi]] = [nums[hi], nums[lo]]
        push({ note: `Swap indices ${lo} and ${hi}.`, line: 6, array: { values: nums, tones: tones(lo, hi), pointers: { lo, hi } }, vars: { k } })
        lo++; hi--
      }
    }
    rev(0, n - 1, 8, 'the whole array')
    rev(0, k - 1, 9, `the first ${k}`)
    rev(k, n - 1, 10, 'the rest')
    push({ note: `Rotated right by ${k}.`, line: 10, array: { values: nums, tones: Object.fromEntries(nums.map((_, x) => [x, 'found'])) }, vars: { k, result: JSON.stringify(nums) } })
    return frames
  },
}
