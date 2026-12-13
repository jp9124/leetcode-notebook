import type { Problem, Tone } from '../types'
import { intervalList, recorder } from '../viz/helpers'

export const mergeIntervals: Problem = {
  id: 56,
  slug: 'merge-intervals',
  title: 'Merge Intervals',
  difficulty: 'Medium',
  category: 'Interval',
  prompt: 'Given a list of `intervals`, merge all overlapping ones and return the non-overlapping intervals that cover the same ranges.',
  intuition: 'After sorting by start, anything that overlaps the last merged interval comes right after it. So sweep once: if the next interval starts before the current merged one ends, extend that one\'s end. Otherwise start a new merged interval.',
  steps: [
    'Sort by start.',
    'merged = [first interval].',
    'For each next [s, e]: if s ≤ merged[-1].end, extend the end to max(end, e); otherwise append it.',
  ],
  time: 'O(n log n) for the sort',
  space: 'O(n)',
  concepts: ['intervals', 'sorting'],
  pitfalls: ['Extend with max(end, e), not e: an interval can sit entirely inside the previous one ([1,10] then [2,3]).'],
  code: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for s, e in intervals[1:]:
        if s <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], e)
        else:
            merged.append([s, e])
    return merged`,
  examples: [
    { label: 'Classic', input: { intervals: [[1, 3], [8, 10], [2, 6], [15, 18]] } },
    { label: 'Nested', input: { intervals: [[1, 10], [2, 3], [4, 5], [11, 12]] } },
  ],
  visualize(input) {
    const ivs = intervalList(input, 'intervals').sort((a, b) => a[0] - b[0])
    const all = ivs.flat()
    const range: [number, number] = [Math.min(...all), Math.max(...all)]
    const { frames, push } = recorder()
    const merged: [number, number][] = [[...ivs[0]]]
    const tones: Record<number, Tone> = { 0: 'muted' }
    const snap = (note: string, line: number, cur?: number, hotLast = false) =>
      push({ note, line, intervals: [
        { label: 'sorted by start', items: ivs, tones: { ...tones, ...(cur !== undefined ? { [cur]: 'active' as Tone } : {}) }, range },
        { label: 'merged', items: merged, tones: Object.fromEntries(merged.map((_, i) => [i, (hotLast && i === merged.length - 1 ? 'active' : 'found') as Tone])), range },
      ] })
    snap('Sorted by start. The first interval seeds the result.', 3)
    for (let i = 1; i < ivs.length; i++) {
      const [s, e] = ivs[i]
      const last = merged[merged.length - 1]
      if (s <= last[1]) {
        const old = last[1]
        last[1] = Math.max(last[1], e)
        snap(`[${s}, ${e}] starts at ${s} ≤ ${old}: it overlaps, so extend the last merged interval to [${last[0]}, ${last[1]}].`, 6, i, true)
      } else {
        merged.push([s, e])
        snap(`[${s}, ${e}] starts after ${last[1]}: no overlap, so start a new interval.`, 8, i, true)
      }
      tones[i] = 'muted'
    }
    snap(`${merged.length} merged interval${merged.length === 1 ? '' : 's'}.`, 9)
    frames[frames.length - 1].vars = { result: JSON.stringify(merged) }
    return frames
  },
}
