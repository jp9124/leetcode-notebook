import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const myQueue: Problem = {
  id: 232,
  slug: 'implement-queue-using-stacks',
  title: 'Implement Queue using Stacks',
  difficulty: 'Easy',
  category: 'Stack',
  prompt: 'Implement a FIFO queue (push, pop, peek, empty) using only two stacks.',
  intuition: 'Pouring one stack into another reverses its order, which turns LIFO into FIFO. New items go on `inbox`. Reads come from `outbox`, and only when outbox is empty is all of inbox poured into it, so the oldest item ends up on top. Each item is moved at most once, which makes every operation amortised O(1).',
  steps: ['push: append to inbox.', 'peek / pop: if outbox is empty, pour inbox into it. Then read or pop outbox\'s top.', 'empty: both stacks are empty.'],
  time: 'O(1) amortised per operation',
  space: 'O(n)',
  concepts: ['stack', 'design'],
  pitfalls: ['Pour only when outbox is empty. Pouring while it still has items would put newer items on top of older ones.'],
  code: `class MyQueue:
    def __init__(self):
        self.inbox, self.outbox = [], []
    def push(self, x):
        self.inbox.append(x)
    def pop(self):
        self.peek()
        return self.outbox.pop()
    def peek(self):
        if not self.outbox:            # refill only when empty: amortised O(1)
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        return self.outbox[-1]
    def empty(self):
        return not self.inbox and not self.outbox`,
  examples: [
    { label: 'LeetCode', input: { ops: [['push', 1], ['push', 2], ['peek'], ['pop'], ['empty']] } },
    { label: 'Interleaved', input: { ops: [['push', 1], ['push', 2], ['push', 3], ['pop'], ['push', 4], ['pop'], ['pop'], ['pop'], ['empty']] } },
  ],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12 || !ops.every((o) => Array.isArray(o) && ((o[0] === 'push' && Number.isInteger(o[1])) || (['pop', 'peek', 'empty'].includes(o[0]) && o.length === 1))))
      throw new Error('"ops" must be 1–12 operations like ["push", 1], ["pop"], ["peek"] or ["empty"]')
    const { frames, push } = recorder()
    const inbox: number[] = [], outbox: number[] = [], out: (number | boolean | null)[] = []
    const label = (o: any[]) => (o.length > 1 ? `${o[0]}(${o[1]})` : `${o[0]}()`)
    const snap = (note: string, line: number, i: number, hin?: 'push' | 'pop', hout?: 'push' | 'pop') => push({ note, line, aux: [{ kind: 'stack', label: 'inbox', items: inbox.map(String), hot: hin }, { kind: 'stack', label: 'outbox', items: outbox.map(String), hot: hout }, { kind: 'list', label: 'calls', items: ops.map(label), hot: [i] }, { kind: 'list', label: 'output', items: out.map((x) => (x === null ? 'null' : String(x))) }] })
    const refill = (i: number) => {
      if (outbox.length) return
      if (!inbox.length) throw new Error('pop/peek on an empty queue')
      while (inbox.length) outbox.push(inbox.pop()!)
      snap('outbox is empty, so pour inbox into it. The oldest item is now on top.', 12, i, 'pop', 'push')
    }
    ops.forEach((o: any[], i: number) => {
      if (o[0] === 'push') { inbox.push(o[1]); out.push(null); snap(`Push ${o[1]} onto inbox.`, 5, i, 'push') }
      else if (o[0] === 'peek') { refill(i); out.push(outbox[outbox.length - 1]); snap(`The front of the queue is outbox's top: ${outbox[outbox.length - 1]}.`, 13, i) }
      else if (o[0] === 'pop') { refill(i); const x = outbox.pop()!; out.push(x); snap(`Pop ${x} from outbox.`, 8, i, undefined, 'pop') }
      else { const e = !inbox.length && !outbox.length; out.push(e); snap(`Both stacks empty? ${e}.`, 15, i) }
    })
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
