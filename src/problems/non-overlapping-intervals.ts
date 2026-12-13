import type { Problem, Tone } from '../types'
import { intervalList, recorder } from '../viz/helpers'

export const eraseOverlapIntervals: Problem = {
  id: 435,
  slug: 'non-overlapping-intervals',
  title: 'Non-overlapping Intervals',
  difficulty: 'Medium',
  category: 'Interval',
  prompt: 'Return the minimum number of intervals to remove so that the rest don\'t overlap. Intervals that only touch, like [1,2] and [2,3], don\'t count as overlapping.',
  intuition: 'Removing as few as possible means keeping as many as possible. Greedy rule: among the intervals that are still compatible, always keep the one that ends earliest, because it leaves the most room for everything after it. Sort by end; keep an interval if it starts at or after the last kept end, otherwise remove it.',
  steps: [
    'Sort by end time.',
    'end = −∞ (the end of the last kept interval).',
    'If s ≥ end, keep it and set end = e. Otherwise it overlaps, so remove it (count += 1).',
  ],
  time: 'O(n log n)',
  space: 'O(1) besides the sort',
  concepts: ['intervals', 'greedy', 'sorting'],
  pitfalls: ['Sorting by start and always keeping the earlier one fails: one long interval can block many short ones.'],
  code: `def eraseOverlapIntervals(intervals):
    intervals.sort(key=lambda x: x[1])
    removed, end = 0, float('-inf')
    for s, e in intervals:
        if s >= end:
            end = e              # keep it
        else:
            removed += 1         # overlaps the last kept one
    return removed`,
  examples: [
    { label: 'Classic', input: { intervals: [[1, 2], [2, 3], [3, 4], [1, 3]] } },
    { label: 'Long blocker', input: { intervals: [[1, 11], [2, 3], [4, 5], [6, 7], [8, 9]] } },
  ],
  visualize(input) {
    const ivs = intervalList(input, 'intervals').sort((a, b) => a[1] - b[1])
    const all = ivs.flat()
    const range: [number, number] = [Math.min(...all), Math.max(...all)]
    const { frames, push } = recorder()
    let removed = 0, end = -Infinity
    const tones: Record<number, Tone> = {}
    const tags: Record<number, string> = {}
    const snap = (note: string, line: number, cur?: number) =>
      push({ note, line, vars: { removed, end: end === -Infinity ? '-∞' : end }, intervals: [{ label: 'sorted by end', items: ivs, tones: { ...tones, ...(cur !== undefined ? { [cur]: 'active' as Tone } : {}) }, tags, range }] })
    snap('Sorted by end time, earliest finish first.', 3)
    ivs.forEach(([s, e], i) => {
      if (s >= end) {
        const prev = end === -Infinity ? '−∞' : end
        end = e; tones[i] = 'found'; tags[i] = 'keep'
        snap(`[${s}, ${e}] starts at ${s} ≥ ${prev}: no conflict, keep it. end = ${e}.`, 6)
      }
      else { removed++; tones[i] = 'bad'; tags[i] = 'remove'; snap(`[${s}, ${e}] starts before ${end}: it overlaps a kept interval. Remove it.`, 8) }
    })
    snap(`Remove ${removed} interval${removed === 1 ? '' : 's'}.`, 9)
    frames[frames.length - 1].vars = { result: removed }
    return frames
  },
}
