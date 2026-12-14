import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const summaryRanges: Problem = {
  id: 228,
  slug: 'summary-ranges',
  title: 'Summary Ranges',
  difficulty: 'Easy',
  category: 'Intervals',
  prompt: 'Given a sorted array of unique integers, summarise it as the shortest list of ranges: "a->b" for a run a…b, or "a" for a single number.',
  intuition: 'Each range is a maximal run of consecutive integers. Start a run at i, extend j while the next value is exactly one more, then emit i…j and start again after j. Every index is visited once.',
  steps: ['i = 0. While i < n:', 'j = i. Extend j while nums[j + 1] == nums[j] + 1.', 'Emit "nums[i]" if i == j, else "nums[i]->nums[j]". Set i = j + 1.'],
  time: 'O(n)',
  space: 'O(1) besides the output',
  concepts: ['two-pointers', 'intervals'],
  pitfalls: ['Compare with nums[j] + 1, not with i + 1. The values are what must be consecutive, not the indices.'],
  code: `def summaryRanges(nums):
    out, i = [], 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:   # extend the run
            j += 1
        out.append(str(nums[i]) if i == j else f"{nums[i]}->{nums[j]}")
        i = j + 1
    return out`,
  examples: [
    { label: 'Mixed', input: { nums: [0, 1, 2, 4, 5, 7] } },
    { label: 'Starts alone', input: { nums: [0, 2, 3, 4, 6, 8, 9] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 0, 14)
    if (nums.some((v, x) => x && v <= nums[x - 1])) throw new Error('"nums" must be strictly increasing')
    const { frames, push } = recorder()
    const out: string[] = []
    const done: Record<number, Tone> = {}
    let i = 0, run = 0
    while (i < nums.length) {
      let j = i
      while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++
      const s = i === j ? String(nums[i]) : `${nums[i]}->${nums[j]}`
      out.push(s)
      const tone: Tone = run++ % 2 ? 'compare' : 'found'
      for (let x = i; x <= j; x++) done[x] = tone
      push({ note: i === j ? `${nums[i]} stands alone: "${s}".` : `${nums[i]}…${nums[j]} are consecutive: "${s}".`, line: 7, array: { values: nums, tones: { ...done }, window: [i, j] }, aux: [{ kind: 'list', label: 'out', items: [...out] }] })
      i = j + 1
    }
    push({ note: `${out.length} range${out.length === 1 ? '' : 's'}.`, line: 9, array: { values: nums, tones: { ...done } }, aux: [{ kind: 'list', label: 'out', items: [...out] }], vars: { result: JSON.stringify(out) } })
    return frames
  },
}
