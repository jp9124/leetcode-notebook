import type { Problem, Tone } from '../types'
import { intervalList, recorder } from '../viz/helpers'

export const canAttendMeetings: Problem = {
  id: 252,
  slug: 'meeting-rooms',
  title: 'Meeting Rooms',
  difficulty: 'Easy',
  category: 'Interval',
  prompt: 'Given meeting time `intervals` [start, end], decide whether one person could attend all of them.',
  intuition: 'Sort by start time. Then any clash must be between two neighbours: if a meeting starts before the previous one ends, they overlap.',
  steps: ['Sort by start.', 'For each consecutive pair, check whether the next start < the previous end.', 'No clash → True.'],
  time: 'O(n log n)',
  space: 'O(1) besides the sort',
  concepts: ['intervals', 'sorting'],
  pitfalls: ['A meeting ending at 10 and the next starting at 10 is fine. Use strict <.'],
  code: `def canAttendMeetings(intervals):
    intervals.sort()
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i - 1][1]:
            return False
    return True`,
  examples: [
    { label: 'Clash', input: { intervals: [[0, 30], [5, 10], [15, 20]] } },
    { label: 'Fine', input: { intervals: [[7, 10], [2, 4], [10, 12]] } },
  ],
  visualize(input) {
    const ivs = intervalList(input, 'intervals').sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const all = ivs.flat()
    const range: [number, number] = [Math.min(...all), Math.max(...all)]
    const { frames, push } = recorder()
    const snap = (note: string, line: number, tones: Record<number, Tone> = {}) => push({ note, line, intervals: [{ label: 'meetings, sorted by start', items: ivs, tones, range }] })
    snap('Sorted by start time.', 2)
    for (let i = 1; i < ivs.length; i++) {
      if (ivs[i][0] < ivs[i - 1][1]) {
        snap(`Meeting [${ivs[i]}] starts at ${ivs[i][0]}, before [${ivs[i - 1]}] ends at ${ivs[i - 1][1]}. Clash!`, 5, { [i - 1]: 'bad', [i]: 'bad' })
        frames[frames.length - 1].vars = { result: 'False' }
        return frames
      }
      snap(`[${ivs[i]}] starts after [${ivs[i - 1]}] ends. OK.`, 4, { [i - 1]: 'found', [i]: 'active' })
    }
    snap('No clashes: every meeting can be attended.', 6, Object.fromEntries(ivs.map((_, i) => [i, 'found' as Tone])))
    frames[frames.length - 1].vars = { result: 'True' }
    return frames
  },
}
