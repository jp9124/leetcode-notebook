import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const lruCache: Problem = {
  id: 146,
  slug: 'lru-cache',
  title: 'LRU Cache',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Design a Least Recently Used cache with `get(key)` and `put(key, value)`, both in O(1). When it is over `capacity`, evict the key used least recently.',
  intuition: 'You need two things in O(1): look up by key (a hash map) and keep keys ordered by recency (a doubly linked list, where a node can be moved to the end or removed from the front in O(1)). Python\'s OrderedDict is exactly that combination. Every access moves the key to the "most recent" end, and eviction pops from the "least recent" end.',
  steps: ['get: missing → −1. Otherwise move the key to the end (most recent) and return its value.', 'put: if the key exists, move it to the end. Then set the value.', 'Over capacity → pop the first (least recent) item.'],
  time: 'O(1) per operation',
  space: 'O(capacity)',
  concepts: ['design', 'linked-list', 'hash-map'],
  pitfalls: ['Interviewers often want the hand-built version: a dict of key → node, plus a doubly linked list with dummy head and tail nodes.', 'get counts as a use too. Forgetting to move the key on get is the classic bug.'],
  code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.d = OrderedDict()            # least recent first

    def get(self, key):
        if key not in self.d:
            return -1
        self.d.move_to_end(key)           # now most recent
        return self.d[key]

    def put(self, key, value):
        if key in self.d:
            self.d.move_to_end(key)
        self.d[key] = value
        if len(self.d) > self.cap:
            self.d.popitem(last=False)    # evict least recent`,
  examples: [{ label: 'Classic', input: { capacity: 2, ops: [['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['put', 4, 4], ['get', 1], ['get', 3], ['get', 4]] } }],
  visualize(input) {
    const cap = integer(input, 'capacity', 1, 5)
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12 || !ops.every((o) => Array.isArray(o) && ((o[0] === 'get' && o.length === 2) || (o[0] === 'put' && o.length === 3)) && o.slice(1).every((x: unknown) => Number.isInteger(x))))
      throw new Error('"ops" must be like ["put", key, value] or ["get", key]')
    const d: [number, number][] = []
    const out: string[] = []
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i: number, hotKey?: number, tone: Tone = 'active') => push({
      note, line, vars: { capacity: cap },
      chains: [{ label: 'recency order: least recent → most recent', vals: d.map(([k, v]) => `${k}:${v}`), tones: hotKey !== undefined ? Object.fromEntries(d.map(([k], x) => [x, k === hotKey ? tone : 'none']).filter(([, t]) => t !== 'none')) as Record<number, Tone> : {} }],
      aux: [{ kind: 'list', label: 'operations', items: ops.map((o: number[]) => `${o[0]}(${o.slice(1).join(', ')})`), hot: [i] }, { kind: 'list', label: 'output', items: out }],
    })
    ops.forEach((o: any[], i: number) => {
      const idx = d.findIndex(([k]) => k === o[1])
      if (o[0] === 'get') {
        if (idx < 0) { out.push('-1'); snap(`get(${o[1]}): not in the cache, so return -1.`, 10, i); return }
        const [e] = d.splice(idx, 1); d.push(e); out.push(String(e[1]))
        snap(`get(${o[1]}) = ${e[1]}. Move it to the most-recent end.`, 11, i, o[1], 'found')
      } else {
        if (idx >= 0) d.splice(idx, 1)
        d.push([o[1], o[2]]); out.push('null')
        snap(`put(${o[1]}, ${o[2]}): ${idx >= 0 ? 'update the value and move it to the most-recent end' : 'insert it at the most-recent end'}.`, 17, i, o[1], 'found')
        if (d.length > cap) {
          snap(`Over capacity (${d.length} > ${cap}): evict the least recent key, ${d[0][0]}.`, 19, i, d[0][0], 'bad')
          d.shift()
          snap(`Evicted.`, 19, i)
        }
      }
    })
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
