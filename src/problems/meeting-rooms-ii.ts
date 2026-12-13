import type { Problem, Tone } from '../types'
import { intervalList, recorder } from '../viz/helpers'

export const minMeetingRooms: Problem = {
  id: 253,
  slug: 'meeting-rooms-ii',
  title: 'Meeting Rooms II',
  difficulty: 'Medium',
  category: 'Interval',
  prompt: 'Given meeting time `intervals`, return the minimum number of conference rooms needed to hold all of them.',
  intuition: 'Process meetings in start order and keep a min-heap of when each room becomes free. For a new meeting, only the room that frees up earliest matters (the top of the heap). If that room is free by the start time, reuse it (pop its old end time); either way, push the new meeting\'s end. The heap\'s size at the end is the number of rooms used.',
  steps: [
    'Sort meetings by start.',
    'For each meeting: if the earliest end in the heap is ≤ start, pop it (that room is reused).',
    'Push this meeting\'s end.',
    'Answer: len(heap).',
  ],
  time: 'O(n log n)',
  space: 'O(n)',
  concepts: ['heap', 'intervals', 'sorting', 'greedy'],
  pitfalls: ['An alternative: sort the starts and ends separately and sweep with two pointers, counting rooms in use.'],
  code: `import heapq

def minMeetingRooms(intervals):
    intervals.sort()
    ends = []                     # min-heap of end times
    for s, e in intervals:
        if ends and ends[0] <= s:
            heapq.heappop(ends)       # reuse the room that freed up
        heapq.heappush(ends, e)
    return len(ends)`,
  examples: [
    { label: 'Classic', input: { intervals: [[0, 30], [5, 10], [15, 20]] } },
    { label: 'Busy', input: { intervals: [[1, 5], [2, 6], [4, 9], [6, 8], [8, 12], [9, 11]] } },
  ],
  visualize(input) {
    const ivs = intervalList(input, 'intervals').sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const all = ivs.flat()
    const range: [number, number] = [Math.min(...all), Math.max(...all)]
    const { frames, push } = recorder()
    let heap: [number, number][] = [] // [end, room]
    let rooms = 0
    const tones: Record<number, Tone> = {}
    const tags: Record<number, string> = {}
    const snap = (note: string, line: number, cur?: number) =>
      push({
        note, line, vars: { rooms: heap.length },
        intervals: [{ label: 'meetings, sorted by start', items: ivs, tones: { ...tones, ...(cur !== undefined ? { [cur]: 'active' as Tone } : {}) }, tags, range }],
        aux: [{ kind: 'list', label: 'ends (min-heap: room frees at)', items: heap.map(([e, r]) => `${e} (room ${r})`), hot: heap.length ? [0] : [] }],
      })
    snap('Sorted by start. No rooms in use yet.', 5)
    ivs.forEach(([s, e], i) => {
      let room: number
      if (heap.length && heap[0][0] <= s) {
        const [fe, r] = heap.shift()!
        room = r
        snap(`Meeting [${s}, ${e}]: room ${r} frees up at ${fe} ≤ ${s}, so reuse it.`, 8, i)
      } else {
        room = ++rooms
        snap(heap.length ? `Meeting [${s}, ${e}]: the earliest free room opens at ${heap[0][0]} > ${s}. Open room ${room}.` : `Meeting [${s}, ${e}]: open room ${room}.`, 7, i)
      }
      heap.push([e, room])
      heap = heap.sort((a, b) => a[0] - b[0])
      tones[i] = 'found'
      tags[i] = `room ${room}`
      snap(`Push end time ${e}.`, 9)
    })
    snap(`${heap.length} room${heap.length === 1 ? '' : 's'} needed.`, 10)
    frames[frames.length - 1].vars = { result: heap.length }
    return frames
  },
}
