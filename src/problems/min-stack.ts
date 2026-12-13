import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const minStack: Problem = {
  id: 155,
  slug: 'min-stack',
  title: 'Min Stack',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Design a stack supporting `push`, `pop`, `top` and `getMin` (the current minimum), all in O(1) time.',
  intuition: 'The minimum only changes when you push or pop, and a stack undoes changes in reverse order. So keep a second stack alongside: mins[i] is the minimum of everything up to position i. Pushing records min(val, previous min); popping removes both tops together, which automatically restores the previous minimum.',
  steps: ['push: append val, and append min(val, mins[-1]) to mins.', 'pop: pop from both stacks.', 'top: stack[-1]. getMin: mins[-1].'],
  time: 'O(1) for every operation',
  space: 'O(n)',
  concepts: ['stack', 'design'],
  pitfalls: ['A single "current min" variable fails: after popping the minimum, you can\'t recover the previous one.'],
  code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.mins = []       # mins[i] = min of stack[:i+1]

    def push(self, val):
        self.stack.append(val)
        self.mins.append(min(val, self.mins[-1]) if self.mins else val)

    def pop(self):
        self.stack.pop()
        self.mins.pop()

    def top(self):
        return self.stack[-1]

    def getMin(self):
        return self.mins[-1]`,
  examples: [
    { label: 'Classic', input: { ops: [['push', -2], ['push', 0], ['push', -3], ['getMin'], ['pop'], ['top'], ['getMin']] } },
    { label: 'Repeated min', input: { ops: [['push', 5], ['push', 2], ['push', 2], ['push', 7], ['pop'], ['getMin'], ['pop'], ['getMin'], ['pop'], ['getMin']] } },
  ],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12 || !ops.every((o) => Array.isArray(o) && (o[0] === 'push' ? typeof o[1] === 'number' : ['pop', 'top', 'getMin'].includes(o[0]))))
      throw new Error('"ops" must be 1–12 operations like ["push", 3], ["pop"], ["top"], ["getMin"]')
    const { frames, push } = recorder()
    const st: number[] = [], mins: number[] = [], out: string[] = []
    const snap = (note: string, line: number, i: number, hot?: 'push' | 'pop') =>
      push({ note, line, aux: [{ kind: 'list', label: 'operations', items: ops.map((o: any[]) => o[0] + (o.length > 1 ? `(${o[1]})` : '()')), hot: [i] }, { kind: 'stack', label: 'stack', items: st.map(String), hot }, { kind: 'stack', label: 'mins', items: mins.map(String), hot }, { kind: 'list', label: 'output', items: out }] })
    ops.forEach((o: any[], i: number) => {
      if (o[0] === 'push') {
        st.push(o[1]); const m = mins.length ? Math.min(o[1], mins[mins.length - 1]) : o[1]; mins.push(m); out.push('null')
        snap(`push(${o[1]}). The minimum so far is min(${o[1]}, previous) = ${m}.`, 8, i, 'push')
      } else if (!st.length) throw new Error(`${o[0]} on an empty stack`)
      else if (o[0] === 'pop') { st.pop(); mins.pop(); out.push('null'); snap('pop() removes both tops. The previous minimum is back automatically.', 12, i, 'pop') }
      else if (o[0] === 'top') { out.push(String(st[st.length - 1])); snap(`top() = ${st[st.length - 1]}.`, 15, i) }
      else { out.push(String(mins[mins.length - 1])); snap(`getMin() = ${mins[mins.length - 1]}, read in O(1).`, 18, i) }
    })
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
