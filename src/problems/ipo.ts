import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { heappop, heappush, heapTree } from '../viz/heap'

export const findMaximizedCapital: Problem = {
  id: 502,
  slug: 'ipo',
  title: 'IPO',
  difficulty: 'Hard',
  category: 'Heap',
  prompt: 'You start with capital w and may finish at most k projects. Project i needs capital[i] to start and adds profits[i] to your capital when done. Return the maximum capital you can end with.',
  intuition: 'Profit only ever increases capital, so the greedy choice is always the most profitable project you can currently afford. Sort projects by required capital. As w grows, sweep a pointer forward and push every newly affordable project\'s profit into a max-heap. Each round, pop the top profit. Once a project is affordable it stays affordable, so nothing in the heap ever has to leave.',
  steps: ['Sort the (capital, profit) pairs by capital.', 'Repeat k times: push the profits of all projects with capital ≤ w onto a max-heap.', 'If the heap is empty, stop. Otherwise pop the largest profit and add it to w.', 'Return w.'],
  time: 'O(n log n + k log n)',
  space: 'O(n)',
  concepts: ['heap', 'greedy', 'sorting'],
  pitfalls: ['Python\'s heapq is a min-heap. Push −profit to get a max-heap.', 'Stop early when nothing is affordable, or you\'d pop from an empty heap.'],
  code: `import heapq

def findMaximizedCapital(k, w, profits, capital):
    projects = sorted(zip(capital, profits))
    avail = []                          # max-heap of profits (negated)
    i = 0
    for _ in range(k):
        while i < len(projects) and projects[i][0] <= w:
            heapq.heappush(avail, -projects[i][1])
            i += 1
        if not avail:
            break
        w -= heapq.heappop(avail)       # adds the largest profit
    return w`,
  examples: [
    { label: 'k = 2', input: { k: 2, w: 0, profits: [1, 2, 3], capital: [0, 1, 1] } },
    { label: 'k = 3', input: { k: 3, w: 0, profits: [1, 2, 3], capital: [0, 1, 2] } },
    { label: 'Stuck', input: { k: 3, w: 1, profits: [5, 4, 9], capital: [1, 7, 20] } },
  ],
  visualize(input) {
    const profits = numArray(input, 'profits', 1, 10)
    const capital = numArray(input, 'capital', profits.length, profits.length)
    const k = integer(input, 'k', 1, 10)
    let w = integer(input, 'w', 0, 1e9)
    const projects = capital.map((c, i): [number, number] => [c, profits[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const { frames, push } = recorder()
    const heap: number[] = []
    const gt = (a: number, b: number) => a > b
    let i = 0
    const done: number[] = []
    const snap = (note: string, line: number) => {
      const tones: Record<number, Tone> = {}
      for (let j = 0; j < i; j++) tones[j] = 'found'
      push({ note, line, arrays: [{ label: 'capital needed (sorted)', values: projects.map((p) => p[0]), tones }, { label: 'profit', values: projects.map((p) => p[1]), tones }], trees: [heapTree(heap, 'affordable profits (max-heap)', heap.length ? { 0: 'active' } : {})], aux: [{ kind: 'list', label: 'done', items: done.map(String) }], vars: { w, round: done.length } })
    }
    snap(`Projects sorted by the capital they need. You start with w = ${w}.`, 4)
    for (let r = 0; r < k; r++) {
      while (i < projects.length && projects[i][0] <= w) {
        heappush(heap, projects[i][1], gt)
        i++
        snap(`Needs ${projects[i - 1][0]} ≤ ${w}: now affordable. Push its profit ${projects[i - 1][1]}.`, 9)
      }
      if (!heap.length) { snap(`Nothing affordable with w = ${w}. Stop early.`, 12); break }
      const p = heappop(heap, gt)
      w += p
      done.push(p)
      snap(`Take the most profitable project (+${p}). w = ${w}.`, 13)
    }
    snap(`Final capital: ${w}.`, 14)
    frames[frames.length - 1].vars = { result: w }
    return frames
  },
}
