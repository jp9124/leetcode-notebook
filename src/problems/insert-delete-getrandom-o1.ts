import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const randomizedSet: Problem = {
  id: 380,
  slug: 'insert-delete-getrandom-o1',
  title: 'Insert Delete GetRandom O(1)',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Design a set supporting `insert`, `remove` and `getRandom` (each element equally likely), all in average O(1) time.',
  intuition: 'A hash set gives O(1) insert and remove but can\'t pick a random element. An array gives O(1) random pick but O(n) removal from the middle. Use both: an array of values plus a map from value to index. To remove in O(1), move the array\'s last element into the hole, update its index in the map, and pop the end. The array stays packed, so `random.choice` is O(1).',
  steps: ['insert: if new, record idx[val] = len(vals) and append it.', 'remove: move the last value into val\'s slot, update its index, pop the end, and delete val from the map.', 'getRandom: pick a random element of vals.'],
  time: 'O(1) average per operation',
  space: 'O(n)',
  concepts: ['hash-map', 'design'],
  pitfalls: ['When removing the last element itself, the swap is a harmless no-op, but update idx[last] before deleting idx[val], or you\'ll re-add the deleted key.'],
  code: `import random

class RandomizedSet:
    def __init__(self):
        self.idx = {}                  # value -> position in vals
        self.vals = []
    def insert(self, val):
        if val in self.idx:
            return False
        self.idx[val] = len(self.vals)
        self.vals.append(val)
        return True
    def remove(self, val):
        if val not in self.idx:
            return False
        i, last = self.idx[val], self.vals[-1]
        self.vals[i] = last            # move the last value into the hole
        self.idx[last] = i
        self.vals.pop()
        del self.idx[val]
        return True
    def getRandom(self):
        return random.choice(self.vals)`,
  examples: [
    { label: 'Basics', input: { ops: [['insert', 1], ['remove', 2], ['insert', 2], ['remove', 1], ['insert', 2], ['getRandom']] } },
    { label: 'Swap-remove', input: { ops: [['insert', 10], ['insert', 20], ['insert', 30], ['remove', 10], ['insert', 40], ['remove', 30], ['remove', 40], ['getRandom']] } },
  ],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12 || !ops.every((o) => Array.isArray(o) && ((['insert', 'remove'].includes(o[0]) && Number.isInteger(o[1])) || (o[0] === 'getRandom' && o.length === 1))))
      throw new Error('"ops" must be 1–12 operations like ["insert", 5], ["remove", 5] or ["getRandom"]')
    const { frames, push } = recorder()
    const idx = new Map<number, number>(), vals: number[] = [], out: (boolean | number | null)[] = []
    const label = (o: any[]) => (o.length > 1 ? `${o[0]}(${o[1]})` : `${o[0]}()`)
    const snap = (note: string, line: number, i: number, tones: Record<number, 'found' | 'active' | 'bad'> = {}, hot?: string) => push({ note, line, array: { label: 'vals', values: [...vals], tones }, aux: [{ kind: 'map', label: 'idx', entries: [...idx.entries()].map(([k, v]) => [String(k), v]), hot }, { kind: 'list', label: 'calls', items: ops.map(label), hot: [i] }, { kind: 'list', label: 'output', items: out.map((x) => String(x)) }] })
    ops.forEach((o: any[], i: number) => {
      const v = o[1]
      if (o[0] === 'insert') {
        if (idx.has(v)) { out.push(false); snap(`${v} is already in the set: return False.`, 9, i) }
        else { idx.set(v, vals.length); vals.push(v); out.push(true); snap(`Append ${v} at index ${vals.length - 1} and record it in idx.`, 11, i, { [vals.length - 1]: 'found' }, String(v)) }
      } else if (o[0] === 'remove') {
        if (!idx.has(v)) { out.push(false); snap(`${v} isn't in the set: return False.`, 15, i) }
        else {
          const at = idx.get(v)!, last = vals[vals.length - 1]
          vals[at] = last; idx.set(last, at)
          snap(at === vals.length - 1 ? `${v} is the last value, so it can simply be popped.` : `Move the last value ${last} into ${v}'s slot ${at}.`, 17, i, { [at]: 'active', [vals.length - 1]: 'bad' }, String(last))
          vals.pop(); idx.delete(v); out.push(true)
          snap(`Pop the end and delete ${v} from idx. Every step was O(1).`, 20, i)
        }
      } else {
        if (!vals.length) throw new Error('getRandom needs a non-empty set')
        if (vals.length > 1) throw new Error('call getRandom only when the set has one element, so the example has a fixed answer')
        out.push(vals[0]); snap(`Pick a random element of vals: ${vals[0]} (the only one).`, 23, i, { 0: 'found' })
      }
    })
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
