import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const maxArea: Problem = {
  id: 11,
  slug: 'container-with-most-water',
  title: 'Container With Most Water',
  difficulty: 'Medium',
  category: 'Array',
  prompt: 'Given `height[i]`, the heights of vertical lines, pick two lines that together with the x-axis hold the most water. Return that maximum area.',
  intuition: 'Start with the widest container (both ends). Area = width × the shorter line. Moving the taller line inward can never help: the width shrinks and the height is still capped by the shorter line. So always move the shorter one.',
  steps: [
    'l = 0, r = n − 1.',
    'Compute area = (r − l) × min(height[l], height[r]) and keep the best.',
    'Move the pointer at the shorter line inward; repeat until they meet.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers', 'min-max'],
  pitfalls: ['Area uses the shorter line, not the average of the two.'],
  code: `def maxArea(height):
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        area = (r - l) * min(height[l], height[r])
        best = max(best, area)
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
  examples: [
    { label: 'Classic', input: { height: [1, 8, 6, 2, 5, 4, 8, 3, 7] } },
    { label: 'Small', input: { height: [4, 3, 2, 1, 4] } },
  ],
  visualize(input) {
    const h = numArray(input, 'height', 2)
    if (h.some((x) => x < 0)) throw new Error('heights must be non-negative')
    const { frames, push } = recorder()
    let l = 0, r = h.length - 1, best = 0
    let bestPair: [number, number] | null = null
    const arr = (t: any = 'active') => ({
      values: h, bars: true, window: [l, r] as [number, number], pointers: { l, r },
      tones: { ...(bestPair ? { [bestPair[0]]: 'found', [bestPair[1]]: 'found' } : {}), [l]: t, [r]: t },
    })
    push({ note: 'Start with the widest possible container.', line: 2, array: arr(), vars: { best } })
    while (l < r) {
      const area = (r - l) * Math.min(h[l], h[r])
      push({ note: `Width ${r - l} × min(${h[l]}, ${h[r]}) = ${area}.`, line: 5, array: arr(), vars: { l, r, area, best } })
      if (area > best) { best = area; bestPair = [l, r]; push({ note: `New best area: ${best}.`, line: 6, array: arr('found'), vars: { l, r, area, best } }) }
      if (h[l] < h[r]) { push({ note: `Left (${h[l]}) is shorter, so move l inward.`, line: 8, array: arr('compare'), vars: { l, r, best } }); l++ }
      else { push({ note: `Right (${h[r]}) is shorter or equal, so move r inward.`, line: 10, array: arr('compare'), vars: { l, r, best } }); r-- }
    }
    push({ note: `Pointers met. Max area = ${best}.`, line: 11, array: { values: h, bars: true, tones: bestPair ? { [bestPair[0]]: 'found', [bestPair[1]]: 'found' } : {}, window: bestPair ?? undefined }, vars: { result: best } })
    return frames
  },
}
