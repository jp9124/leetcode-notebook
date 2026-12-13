import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const groupAnagrams: Problem = {
  id: 49,
  slug: 'group-anagrams',
  title: 'Group Anagrams',
  difficulty: 'Medium',
  category: 'String',
  prompt: 'Group the strings in `strs` so that anagrams end up together. The groups can be in any order.',
  intuition: 'Anagrams become identical once their letters are sorted ("eat", "tea" and "ate" all become "aet"). Use that sorted form as a dictionary key and collect the words under it.',
  steps: ['For each word, key = its letters sorted.', 'groups[key].append(word).', 'Return the dictionary\'s values.'],
  time: 'O(n · k log k): k = the word length',
  space: 'O(n · k)',
  concepts: ['hash-map', 'counter', 'sorting'],
  pitfalls: ['Lists can\'t be dict keys. Join the sorted letters into a string (or use a tuple).', 'An O(n·k) alternative: use a tuple of 26 letter counts as the key.'],
  code: `from collections import defaultdict

def groupAnagrams(strs):
    groups = defaultdict(list)
    for w in strs:
        key = ''.join(sorted(w))     # anagrams share a sorted form
        groups[key].append(w)
    return list(groups.values())`,
  examples: [{ label: 'Classic', input: { strs: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'] } }],
  visualize(input) {
    const strs = input?.strs
    if (!Array.isArray(strs) || strs.length < 1 || strs.length > 10 || !strs.every((w) => typeof w === 'string' && w.length <= 8)) throw new Error('"strs" must be 1–10 strings of up to 8 characters')
    const { frames, push } = recorder()
    const g = new Map<string, string[]>()
    const map = (hot?: string) => ({ kind: 'map' as const, label: 'groups (sorted key → words)', entries: [...g.entries()].map(([k, v]) => [k || '""', `[${v.join(', ')}]`] as [string, string]), hot })
    push({ note: 'Empty groups.', line: 4, aux: [{ kind: 'list', label: 'strs', items: strs }, map()] })
    strs.forEach((w: string, i: number) => {
      const key = w.split('').sort().join('')
      push({ note: `"${w}" sorted is "${key}".`, line: 6, aux: [{ kind: 'list', label: 'strs', items: strs, hot: [i] }, map()], vars: { w, key } })
      if (!g.has(key)) g.set(key, [])
      g.get(key)!.push(w)
      push({ note: g.get(key)!.length > 1 ? `"${key}" is already a key: "${w}" joins its group.` : `New key "${key}".`, line: 7, aux: [{ kind: 'list', label: 'strs', items: strs, hot: [i] }, map(key || '""')], vars: { w, key } })
    })
    push({ note: `${g.size} group${g.size === 1 ? '' : 's'}.`, line: 8, aux: [map()], vars: { result: JSON.stringify([...g.values()]) } })
    return frames
  },
}
