import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'
import { heapify, heappop, heappush, heapTree, tupleLt } from '../viz/heap'

export const leastInterval: Problem = {
  id: 621,
  slug: 'task-scheduler',
  title: 'Task Scheduler',
  difficulty: 'Medium',
  category: 'Heap / Priority Queue',
  prompt: 'A CPU runs one task (a letter) per time unit. The same letter needs at least `n` units between runs, and the CPU may idle. Return the minimum total time to finish every task.',
  intuition: 'Greedy: at each time step, run whichever available task has the most copies left. Big piles are the ones that create idle time, so working them down early lets the other tasks fill the gaps. A max-heap gives the most-remaining task. A queue holds tasks that are cooling down, along with the time they become available again.',
  steps: ['Max-heap of the remaining counts.', 'Each tick: pop the biggest count and run one copy. If any remain, queue (count, time + n).', 'When the front of the queue has cooled down, push it back into the heap.', 'An empty heap with a non-empty queue means the CPU idles that tick.'],
  time: 'O(T · log 26), where T is the answer',
  space: 'O(26)',
  concepts: ['heap', 'greedy', 'deque', 'counter'],
  pitfalls: ['A closed-form answer also exists: max(len(tasks), (maxf − 1)(n + 1) + #tasks with frequency maxf).'],
  code: `import heapq
from collections import Counter, deque

def leastInterval(tasks, n):
    heap = [-c for c in Counter(tasks).values()]   # max-heap of remaining counts
    heapq.heapify(heap)
    cooling = deque()                  # (count, time it becomes available)
    time = 0
    while heap or cooling:
        time += 1
        if heap:
            c = heapq.heappop(heap) + 1    # run the most frequent task
            if c:
                cooling.append((c, time + n))
        if cooling and cooling[0][1] == time:
            heapq.heappush(heap, cooling.popleft()[0])
    return time`,
  examples: [{ label: 'n = 2', input: { tasks: ['A', 'A', 'A', 'B', 'B', 'B'], n: 2 } }, { label: 'Fills gaps', input: { tasks: ['A', 'A', 'A', 'B', 'C', 'D', 'E'], n: 2 } }, { label: 'No idle', input: { tasks: ['A', 'B', 'C', 'A', 'B', 'C'], n: 1 } }],
  visualize(input) {
    const tasks = input?.tasks
    if (!Array.isArray(tasks) || tasks.length < 1 || tasks.length > 12 || !tasks.every((t) => typeof t === 'string' && /^[A-Z]$/.test(t))) throw new Error('"tasks" must be 1–12 capital letters')
    const n = integer(input, 'n', 0, 4)
    const counts = new Map<string, number>()
    tasks.forEach((t: string) => counts.set(t, (counts.get(t) ?? 0) + 1))
    type Item = [number, string] // [-count, letter]
    const h: Item[] = [...counts.entries()].map(([t, c]) => [-c, t])
    heapify(h, tupleLt)
    const cooling: [number, string, number][] = []
    const timeline: string[] = []
    let time = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number) => push({ note, line, vars: { time }, trees: [heapTree(h.map(([c, t]) => `${t}${-c}`), 'max-heap: task + copies left', h.length ? { 0: 'active' } : {})], aux: [{ kind: 'list', label: 'cooling (task: ready at)', items: cooling.map(([c, t, at]) => `${t}${-c}: ${at}`) }, { kind: 'list', label: 'timeline', items: timeline, hot: timeline.length ? [timeline.length - 1] : [] }] })
    snap('Count each task and put the counts in a max-heap.', 6)
    while (h.length || cooling.length) {
      time++
      if (h.length) {
        const [c, t] = heappop(h, tupleLt)
        timeline.push(t)
        if (c + 1) { cooling.push([c + 1, t, time + n]); snap(`t=${time}: run ${t} (the most copies left). ${-(c + 1)} left, so it cools down until t=${time + n}.`, 14) }
        else snap(`t=${time}: run the last ${t}.`, 12)
      } else { timeline.push('idle'); snap(`t=${time}: nothing is available. Idle.`, 10) }
      if (cooling.length && cooling[0][2] === time) { const [c, t] = cooling.shift()!; heappush(h, [c, t], tupleLt); snap(`${t} has cooled down and goes back in the heap.`, 16) }
    }
    snap(`All tasks done at time ${time}.`, 17)
    frames[frames.length - 1].vars = { result: time }
    return frames
  },
}
