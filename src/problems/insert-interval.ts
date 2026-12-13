import type { Problem, Tone } from '../types'
import { intervalList, recorder } from '../viz/helpers'

export const insertInterval: Problem = {
  id: 57,
  slug: 'insert-interval',
  title: 'Insert Interval',
  difficulty: 'Medium',
  category: 'Interval',
  prompt: '`intervals` is sorted by start and non-overlapping. Insert `newInterval`, merging wherever needed, and return the result (still sorted and non-overlapping).',
  intuition: 'Every existing interval falls into one of three cases: completely before the new one (keep it as is), completely after it (everything from here on is untouched), or overlapping it (absorb it by widening the new interval). One left-to-right pass handles all three.',
  steps: [
    'Interval ends before the new one starts (b < s) → copy it to the result.',
    'Interval starts after the new one ends (a > e) → output the new interval, then the rest unchanged.',
    'Otherwise they overlap → widen: s = min(s, a), e = max(e, b).',
    'If the loop finishes, append the (possibly widened) new interval at the end.',
  ],
  time: 'O(n)',
  space: 'O(n) for the output',
  concepts: ['intervals'],
  pitfalls: ['Touching intervals ([1,2] and [2,3]) count as overlapping here. The strict < and > comparisons handle that.'],
  code: `def insert(intervals, newInterval):
    res = []
    s, e = newInterval
    for i, (a, b) in enumerate(intervals):
        if b < s:                      # entirely before
            res.append([a, b])
        elif a > e:                    # entirely after: done
            return res + [[s, e]] + intervals[i:]
        else:                          # overlap: absorb it
            s, e = min(s, a), max(e, b)
    return res + [[s, e]]`,
  examples: [
    { label: 'Merge several', input: { intervals: [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], newInterval: [4, 8] } },
    { label: 'Simple', input: { intervals: [[1, 3], [6, 9]], newInterval: [2, 5] } },
    { label: 'At the end', input: { intervals: [[1, 3], [4, 5]], newInterval: [7, 9] } },
  ],
  visualize(input) {
    const ivs = intervalList(input, 'intervals', 0, 7)
    const [ns] = intervalList({ x: [input?.newInterval] }, 'x')
    if (ivs.some((x, i) => i > 0 && x[0] <= ivs[i - 1][1])) throw new Error('intervals must be sorted and non-overlapping')
    const all = [...ivs.flat(), ...ns]
    const range: [number, number] = [Math.min(...all), Math.max(...all)]
    const { frames, push } = recorder()
    let [s, e] = ns
    const res: [number, number][] = []
    const tones: Record<number, Tone> = {}
    const snap = (note: string, line: number, cur?: number, out = res) =>
      push({ note, line, vars: { s, e }, intervals: [
        { label: 'intervals', items: ivs, tones: { ...tones, ...(cur !== undefined ? { [cur]: 'active' as Tone } : {}) }, range },
        { label: 'new interval (growing)', items: [[s, e]], tones: { 0: 'compare' }, range },
        { label: 'result', items: out, tones: Object.fromEntries(out.map((_, i) => [i, 'found' as Tone])), range },
      ] })
    snap(`Insert [${s}, ${e}].`, 3)
    for (let i = 0; i < ivs.length; i++) {
      const [a, b] = ivs[i]
      if (b < s) { res.push([a, b]); tones[i] = 'muted'; snap(`[${a}, ${b}] ends before ${s}: copy it over.`, 6, i) }
      else if (a > e) {
        const out = [...res, [s, e] as [number, number], ...ivs.slice(i)]
        snap(`[${a}, ${b}] starts after ${e}: place [${s}, ${e}] and copy everything that remains.`, 8, i, out)
        frames[frames.length - 1].vars = { result: JSON.stringify(out) }
        return frames
      } else {
        ;[s, e] = [Math.min(s, a), Math.max(e, b)]
        tones[i] = 'bad'
        snap(`[${a}, ${b}] overlaps: absorb it. The new interval becomes [${s}, ${e}].`, 10, i)
      }
    }
    const out = [...res, [s, e] as [number, number]]
    snap(`Append [${s}, ${e}] at the end.`, 11, undefined, out)
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
