import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const timeMap: Problem = {
  id: 981,
  slug: 'time-based-key-value-store',
  title: 'Time Based Key-Value Store',
  difficulty: 'Medium',
  category: 'Binary Search',
  prompt: 'Design `set(key, value, timestamp)` and `get(key, timestamp)`. get returns the value set at the largest timestamp ≤ the one given, or "" if there is none. Timestamps passed to set strictly increase.',
  intuition: 'Store each key\'s history as a list of (timestamp, value). Because timestamps only increase, appending keeps the list sorted for free. get then binary-searches for the last entry with a timestamp ≤ the query. Remember each candidate and keep searching to the right for a later one.',
  steps: ['set: append (timestamp, value) to data[key].', 'get: binary search. If items[mid] is at or before the query time, it is a candidate: save it and search right. Otherwise search left.'],
  time: 'set O(1), get O(log n)',
  space: 'O(n)',
  concepts: ['design', 'binary-search', 'hash-map'],
  pitfalls: ['It is a "last ≤" search, so the answer is not necessarily an exact match.'],
  code: `from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.data = defaultdict(list)   # key -> [(timestamp, value)]

    def set(self, key, value, timestamp):
        self.data[key].append((timestamp, value))   # timestamps only increase

    def get(self, key, timestamp):
        items = self.data[key]
        lo, hi, res = 0, len(items) - 1, ""
        while lo <= hi:
            mid = (lo + hi) // 2
            if items[mid][0] <= timestamp:
                res = items[mid][1]       # candidate; look for a later one
                lo = mid + 1
            else:
                hi = mid - 1
        return res`,
  examples: [
    { label: 'Classic', input: { ops: [['set', 'foo', 'bar', 1], ['get', 'foo', 1], ['get', 'foo', 3], ['set', 'foo', 'bar2', 4], ['get', 'foo', 4], ['get', 'foo', 5]] } },
    { label: 'History', input: { ops: [['set', 'k', 'a', 2], ['set', 'k', 'b', 5], ['set', 'k', 'c', 9], ['set', 'k', 'd', 14], ['get', 'k', 10], ['get', 'k', 1]] } },
  ],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 10 || !ops.every((o) => Array.isArray(o) && ((o[0] === 'set' && o.length === 4 && typeof o[3] === 'number') || (o[0] === 'get' && o.length === 3 && typeof o[2] === 'number'))))
      throw new Error('"ops" must be like ["set", key, value, timestamp] or ["get", key, timestamp]')
    const data = new Map<string, [number, string][]>()
    const { frames, push } = recorder()
    const out: string[] = []
    const opsList = (i: number) => ({ kind: 'list' as const, label: 'operations', items: ops.map((o: any[]) => `${o[0]}(${o.slice(1).join(', ')})`), hot: [i] })
    const mapView = () => ({ kind: 'map' as const, label: 'data', entries: [...data.entries()].map(([k, v]) => [k, v.map(([t, x]) => `${t}:${x}`).join(' ')] as [string, string]) })
    ops.forEach((o: any[], i: number) => {
      if (o[0] === 'set') {
        const list = data.get(o[1]) ?? []
        if (list.length && o[3] <= list[list.length - 1][0]) throw new Error('timestamps for a key must strictly increase')
        list.push([o[3], o[2]]); data.set(o[1], list); out.push('null')
        push({ note: `Append (${o[3]}, "${o[2]}") to "${o[1]}". The list stays sorted.`, line: 8, aux: [opsList(i), mapView(), { kind: 'list', label: 'output', items: out }] })
        return
      }
      const items = data.get(o[1]) ?? []
      const ts = o[2]
      let lo = 0, hi = items.length - 1, res = ''
      const arr = (mid?: number, t: Tone = 'active') => ({ label: `timestamps for "${o[1]}"`, values: items.map(([t]) => t), window: lo <= hi ? [lo, hi] as [number, number] : undefined, pointers: { lo, hi, ...(mid !== undefined ? { mid } : {}) }, tones: mid !== undefined ? { [mid]: t } : {} })
      push({ note: `get("${o[1]}", ${ts}): find the last timestamp ≤ ${ts}.`, line: 12, array: arr(), aux: [opsList(i), mapView()], vars: { res: `"${res}"` } })
      while (lo <= hi) {
        const mid = (lo + hi) >> 1
        if (items[mid][0] <= ts) { res = items[mid][1]; push({ note: `${items[mid][0]} ≤ ${ts}: "${res}" is a candidate. Look for a later one.`, line: 17, array: arr(mid, 'found'), aux: [opsList(i), mapView()], vars: { res: `"${res}"` } }); lo = mid + 1 }
        else { push({ note: `${items[mid][0]} > ${ts}: too late, so search left.`, line: 19, array: arr(mid, 'bad'), aux: [opsList(i), mapView()], vars: { res: `"${res}"` } }); hi = mid - 1 }
      }
      out.push(`"${res}"`)
      push({ note: `Return "${res}".`, line: 20, aux: [opsList(i), mapView(), { kind: 'list', label: 'output', items: out }] })
    })
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
