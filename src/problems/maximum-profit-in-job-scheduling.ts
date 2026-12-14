import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const jobScheduling: Problem = {
  id: 1235,
  slug: 'maximum-profit-in-job-scheduling',
  title: 'Maximum Profit in Job Scheduling',
  difficulty: 'Hard',
  category: 'Dynamic Programming',
  prompt: 'Each job has a start time, an end time and a profit. Choose jobs that don\'t overlap (one may start exactly when another ends) to maximise the total profit.',
  intuition: 'Sort jobs by end time. For each job, decide whether to skip it (keep the best so far) or take it (its profit plus the best total among jobs that ended by its start). The best total only grows over time, so keep two parallel lists: the end times at which the best total went up, and those totals. Binary search the end list for the start time.',
  steps: ['Sort jobs by end time. Seed ends = [0], best = [0].', 'For each job (e, s, p): i = bisect_right(ends, s) − 1 is the last breakpoint that ends by s.', 'take = best[i] + p. If take beats best[−1], append (e, take).', 'Return best[−1].'],
  time: 'O(n log n)',
  space: 'O(n)',
  concepts: ['dynamic-programming', 'binary-search', 'sorting'],
  pitfalls: ['Use bisect_right, because a job ending exactly at s is compatible.', 'Sort by end time, not start time, so the earlier answers are complete when you look them up.'],
  code: `from bisect import bisect_right

def jobScheduling(startTime, endTime, profit):
    jobs = sorted(zip(endTime, startTime, profit))
    ends = [0]
    best = [0]                          # best[i]: max profit by time ends[i]
    for e, s, p in jobs:
        i = bisect_right(ends, s) - 1   # last breakpoint ending by s
        take = best[i] + p
        if take > best[-1]:
            ends.append(e)
            best.append(take)
    return best[-1]`,
  examples: [
    { label: 'Four jobs', input: { startTime: [1, 2, 3, 3], endTime: [3, 4, 5, 6], profit: [50, 10, 40, 70] } },
    { label: 'Five jobs', input: { startTime: [1, 2, 3, 4, 6], endTime: [3, 5, 10, 6, 9], profit: [20, 20, 100, 70, 60] } },
    { label: 'All overlap', input: { startTime: [1, 1, 1], endTime: [2, 3, 4], profit: [5, 6, 4] } },
  ],
  visualize(input) {
    const st = numArray(input, 'startTime', 1, 8)
    const en = numArray(input, 'endTime', st.length, st.length)
    const pr = numArray(input, 'profit', st.length, st.length)
    if (st.some((s, i) => !(s < en[i]) || s < 1)) throw new Error('each job needs 1 ≤ start < end')
    const jobs = en.map((e, i): [number, number, number] => [e, st[i], pr[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2])
    const { frames, push } = recorder()
    const ends = [0], best = [0]
    const items: [number, number][] = jobs.map(([e, s]) => [s, e])
    const tags = Object.fromEntries(jobs.map(([, , p], j) => [j, `$${p}`]))
    const snap = (note: string, line: number, j?: number, i?: number) => {
      const tones: Record<number, Tone> = {}
      if (j !== undefined) tones[j] = 'active'
      push({ note, line, intervals: [{ label: 'jobs sorted by end time', items, tones, tags }], arrays: [{ label: 'ends', values: [...ends], tones: i !== undefined ? { [i]: 'compare' } : {} }, { label: 'best', values: [...best], tones: i !== undefined ? { [i]: 'compare' } : {} }] })
    }
    snap('Sort by end time. Breakpoint 0 means no jobs yet and $0 profit.', 6)
    jobs.forEach(([e, s, p], j) => {
      let i = ends.length
      while (i > 0 && ends[i - 1] > s) i--
      i -= 1
      const take = best[i] + p
      if (take > best[best.length - 1]) {
        ends.push(e); best.push(take)
        snap(`Job [${s}, ${e}]: the best total finished by ${s} is $${best[i]}, so taking it gives $${take}. That's a new best at time ${e}.`, 12, j, i)
      } else snap(`Job [${s}, ${e}]: taking it gives $${best[i]} + $${p} = $${take}, which doesn't beat $${best[best.length - 1]}. Skip it.`, 10, j, i)
    })
    snap(`Maximum profit: $${best[best.length - 1]}.`, 13)
    frames[frames.length - 1].vars = { result: best[best.length - 1] }
    return frames
  },
}
