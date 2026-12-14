import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const recentCounter: Problem = {
  id: 933,
  slug: 'number-of-recent-calls',
  title: 'Number of Recent Calls',
  difficulty: 'Easy',
  category: 'Queue',
  prompt: 'Design `RecentCounter`, where `ping(t)` records a request at time t (in milliseconds) and returns how many requests happened in the window [t − 3000, t]. The values of t passed in are strictly increasing.',
  intuition: 'Since times only increase, a request that falls out of the window never comes back into it. Keep the requests in a queue: add each new ping at the back, drop expired ones from the front, and the queue\'s length is the answer.',
  steps: ['ping(t): append t.', 'While the oldest time is before t − 3000, pop it from the front.', 'Return the queue\'s length.'],
  time: 'O(1) amortized per ping',
  space: 'O(W), where W is the number of pings within one window',
  concepts: ['deque', 'sliding-window', 'design'],
  pitfalls: ['`list.pop(0)` is O(n) in Python. Use `collections.deque` for O(1) pops from the front.', 'The window includes t − 3000 itself.'],
  code: `from collections import deque

class RecentCounter:
    def __init__(self):
        self.q = deque()

    def ping(self, t):
        self.q.append(t)
        while self.q[0] < t - 3000:    # drop calls older than 3000 ms
            self.q.popleft()
        return len(self.q)`,
  examples: [
    { label: 'Classic', input: { ops: [['ping', 1], ['ping', 100], ['ping', 3001], ['ping', 3002]] } },
    { label: 'Bursts', input: { ops: [['ping', 10], ['ping', 20], ['ping', 3015], ['ping', 6100], ['ping', 6200]] } },
  ],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 10 || !ops.every((o) => Array.isArray(o) && o[0] === 'ping' && Number.isInteger(o[1])))
      throw new Error('"ops" must be 1–10 operations like ["ping", 100]')
    const ts = ops.map((o: any[]) => o[1] as number)
    if (ts.some((t: number, i: number) => i && t <= ts[i - 1])) throw new Error('ping times must be strictly increasing')
    const { frames, push } = recorder()
    const q: number[] = [], out: number[] = []
    const snap = (note: string, line: number, i: number, t: number) => push({
      note, line,
      aux: [{ kind: 'list', label: 'calls', items: ops.map((o: any[]) => `ping(${o[1]})`), hot: [i] }, { kind: 'row', label: `queue (window ${t - 3000}…${t})`, values: [...q] }, { kind: 'list', label: 'output', items: out.map(String) }],
      vars: { t },
    })
    ts.forEach((t: number, i: number) => {
      q.push(t)
      snap(`ping(${t}): add it to the back of the queue.`, 8, i, t)
      while (q[0] < t - 3000) { const old = q.shift(); snap(`${old} < ${t} − 3000 = ${t - 3000}: too old, so drop it from the front.`, 10, i, t) }
      out.push(q.length)
      snap(`${q.length} call${q.length === 1 ? '' : 's'} in the window.`, 11, i, t)
    })
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
