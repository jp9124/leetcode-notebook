import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const uniqueOccurrences: Problem = {
  id: 1207,
  slug: 'unique-number-of-occurrences',
  title: 'Unique Number of Occurrences',
  difficulty: 'Easy',
  category: 'Hash Map / Set',
  prompt: 'Return whether every value in `arr` occurs a different number of times.',
  intuition: 'Count each value with a hash map. Then check the counts themselves for duplicates using a set: if a count shows up twice, two values share an occurrence number.',
  steps: ['counts = Counter(arr).', 'For each count: if it\'s already in `seen`, return False. Otherwise add it.', 'Return True if every count was new.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['counter', 'hash-set'],
  pitfalls: ['A shorter version: `len(set(counts.values())) == len(counts)`.'],
  code: `from collections import Counter

def uniqueOccurrences(arr):
    counts = Counter(arr)
    seen = set()
    for c in counts.values():
        if c in seen:                  # two values share this count
            return False
        seen.add(c)
    return True`,
  examples: [
    { label: 'Unique', input: { arr: [1, 2, 2, 1, 1, 3] } },
    { label: 'Shared count', input: { arr: [1, 2, 3, 3] } },
  ],
  visualize(input) {
    const a = numArray(input, 'arr', 1, 14)
    const { frames, push } = recorder()
    const counts = new Map<number, number>()
    a.forEach((x, i) => {
      counts.set(x, (counts.get(x) ?? 0) + 1)
      push({ note: `Count ${x}: it has appeared ${counts.get(x)} time${counts.get(x) === 1 ? '' : 's'} so far.`, line: 4, array: { values: a, pointers: { i }, tones: { [i]: 'active' } }, aux: [{ kind: 'map', label: 'counts', entries: [...counts].map(([k, v]) => [String(k), v]), hot: String(x) }] })
    })
    const seen: number[] = []
    const entries = [...counts].map(([k, v]) => [String(k), v] as [string, number])
    for (const [k, c] of counts) {
      if (seen.includes(c)) {
        push({ note: `${k} occurs ${c} times, but another value already does. Return False.`, line: 8, aux: [{ kind: 'map', label: 'counts', entries, hot: String(k) }, { kind: 'set', label: 'seen counts', items: [...seen], hot: c }], vars: { result: 'False' } })
        return frames
      }
      seen.push(c)
      push({ note: `${k} occurs ${c} time${c === 1 ? '' : 's'}, a count not seen yet.`, line: 9, aux: [{ kind: 'map', label: 'counts', entries, hot: String(k) }, { kind: 'set', label: 'seen counts', items: [...seen], hot: c }] })
    }
    push({ note: 'Every count is different. Return True.', line: 10, aux: [{ kind: 'map', label: 'counts', entries }, { kind: 'set', label: 'seen counts', items: [...seen] }], vars: { result: 'True' } })
    return frames
  },
}
