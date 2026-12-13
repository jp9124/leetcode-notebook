import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const largestRectangleArea: Problem = {
  id: 84,
  slug: 'largest-rectangle-in-histogram',
  title: 'Largest Rectangle in Histogram',
  difficulty: 'Hard',
  category: 'Stack',
  prompt: 'Given bar heights of a histogram (each bar 1 wide), return the area of the largest rectangle that fits inside it.',
  intuition: 'Each bar\'s best rectangle uses the bar\'s full height and stretches left and right until it hits a shorter bar. Keep a stack of bars whose heights increase. Each entry is (start index, height), where start is how far left that height can stretch. When a shorter bar arrives, every taller bar on the stack has found its right edge: pop it and measure its rectangle. The new bar inherits the start of the last bar it popped, because it can stretch back over them.',
  steps: [
    'Add a sentinel 0 at the end so every bar gets popped.',
    'While the top height ≥ h: pop (j, sh) and measure sh × (i − j). Set start = j.',
    'Push (start, h).',
  ],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['monotonic-stack', 'stack'],
  pitfalls: ['Without the sentinel, bars still on the stack at the end are never measured.'],
  code: `def largestRectangleArea(heights):
    best, stack = 0, []           # (start index, height), heights increasing
    for i, h in enumerate(heights + [0]):
        start = i
        while stack and stack[-1][1] >= h:
            j, sh = stack.pop()
            best = max(best, sh * (i - j))
            start = j                 # h can extend back to where sh began
        stack.append((start, h))
    return best`,
  examples: [{ label: 'Classic', input: { heights: [2, 1, 5, 6, 2, 3] } }, { label: 'Valley', input: { heights: [4, 2, 0, 3, 2, 4, 3, 4] } }],
  visualize(input) {
    const h = numArray(input, 'heights', 1, 12)
    if (h.some((x) => x < 0)) throw new Error('heights must be non-negative')
    const { frames, push } = recorder()
    let best = 0
    let bestR: [number, number] | null = null
    const st: [number, number][] = []
    const bestT = (): Record<number, Tone> => (bestR ? Object.fromEntries(Array.from({ length: bestR[1] - bestR[0] + 1 }, (_, k) => [bestR![0] + k, 'found' as Tone])) : {})
    const snap = (note: string, line: number, i: number, win?: [number, number]) =>
      push({ note, line, array: { values: h, bars: true, window: win, pointers: i < h.length ? { i } : {}, tones: { ...bestT(), ...(i < h.length ? { [i]: 'active' as Tone } : {}) } }, aux: [{ kind: 'stack', label: 'stack (start, height)', items: st.map(([s, x]) => `(${s}, ${x})`) }], vars: { best } })
    ;[...h, 0].forEach((x, i) => {
      let start = i
      while (st.length && st[st.length - 1][1] >= x) {
        const [j, sh] = st.pop()!
        const area = sh * (i - j)
        if (area > best) { best = area; bestR = [j, i - 1] }
        snap(`${i === h.length ? 'Sentinel 0' : `Height ${x}`} ≤ ${sh}: the bar of height ${sh} stretches from ${j} to ${i - 1}. Area = ${sh} × ${i - j} = ${area}.`, 7, i, [j, i - 1])
        start = j
      }
      st.push([start, x])
      if (i < h.length) snap(`Push (${start}, ${x}).${start < i ? ` It can stretch back to index ${start}.` : ''}`, 9, i)
    })
    snap(`Largest rectangle: ${best}.`, 10, h.length, bestR ?? undefined)
    frames[frames.length - 1].vars = { result: best }
    return frames
  },
}
