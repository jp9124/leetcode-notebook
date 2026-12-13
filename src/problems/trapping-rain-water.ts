import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const trap: Problem = {
  id: 42,
  slug: 'trapping-rain-water',
  title: 'Trapping Rain Water',
  difficulty: 'Hard',
  category: 'Two Pointers',
  prompt: 'Given bar heights `height`, compute how much rain water is trapped between the bars after it rains.',
  intuition: 'Water above bar i = min(tallest bar to its left, tallest bar to its right) − height[i]. With two pointers you don\'t need both maxima exactly. Whichever side has the lower bar is limited by its own running max, because the other side is guaranteed to have something at least as tall. So settle that side, add its water, and move inward.',
  steps: [
    'l and r at the ends; left_max = right_max = 0.',
    'If height[l] < height[r]: update left_max, add left_max − height[l], then l += 1.',
    'Otherwise do the same on the right side.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers', 'prefix-suffix', 'min-max'],
  pitfalls: ['The prefix-max/suffix-max array version is easier to come up with (O(n) space). Two pointers is the follow-up that gets space down to O(1).'],
  code: `def trap(height):
    l, r = 0, len(height) - 1
    left_max = right_max = water = 0
    while l < r:
        if height[l] < height[r]:
            left_max = max(left_max, height[l])
            water += left_max - height[l]
            l += 1
        else:
            right_max = max(right_max, height[r])
            water += right_max - height[r]
            r -= 1
    return water`,
  examples: [
    { label: 'Classic', input: { height: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] } },
    { label: 'Basin', input: { height: [4, 2, 0, 3, 2, 5] } },
  ],
  visualize(input) {
    const h = numArray(input, 'height', 1, 14)
    if (h.some((x) => x < 0)) throw new Error('heights must be non-negative')
    const { frames, push } = recorder()
    let l = 0, r = h.length - 1, lm = 0, rm = 0, water = 0
    const above: (number | null)[] = h.map(() => null)
    const snap = (note: string, line: number, i?: number) =>
      push({ note, line, array: { values: h, bars: true, pointers: { l, r }, tones: i !== undefined ? { [i]: 'active' } : {} }, aux: [{ kind: 'row', label: 'water above each bar', values: above, hot: i }], vars: { left_max: lm, right_max: rm, water } })
    snap('Settle bars from the outside in.', 3)
    while (l < r) {
      if (h[l] < h[r]) {
        lm = Math.max(lm, h[l]); const w = lm - h[l]; water += w; above[l] = w
        snap(`Left side is lower (${h[l]} < ${h[r]}), so it is bounded by left_max = ${lm}. Water above bar ${l}: ${w}.`, 7, l)
        l++
      } else {
        rm = Math.max(rm, h[r]); const w = rm - h[r]; water += w; above[r] = w
        snap(`Right side is lower or equal (${h[r]} ≤ ${h[l]}), so it is bounded by right_max = ${rm}. Water above bar ${r}: ${w}.`, 11, r)
        r--
      }
    }
    above[l] = above[l] ?? 0
    snap(`Total trapped water: ${water}.`, 13)
    frames[frames.length - 1].vars = { result: water }
    return frames
  },
}
