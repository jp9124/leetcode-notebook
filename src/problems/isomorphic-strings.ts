import type { ArrayState, Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const isIsomorphic: Problem = {
  id: 205,
  slug: 'isomorphic-strings',
  title: 'Isomorphic Strings',
  difficulty: 'Easy',
  category: 'Hashmap',
  prompt: 'Two strings are isomorphic if the characters of `s` can be consistently replaced to get `t`: each character maps to one character, and no two characters map to the same one. Return whether s and t are isomorphic.',
  intuition: 'The mapping must be a bijection, so check both directions. Keep s→t and t→s maps. At each position, if either map already sends the character somewhere else, it\'s a conflict. A single s→t map would miss two s letters claiming the same t letter (as in "badc" vs "baba").',
  steps: ['For each pair (a, b): if st[a] exists and isn\'t b, or ts[b] exists and isn\'t a, return False.', 'Record st[a] = b and ts[b] = a.', 'Return True.'],
  time: 'O(n)',
  space: 'O(alphabet)',
  concepts: ['hash-map'],
  pitfalls: ['Check both directions. A one-way map accepts "badc" → "baba", which is wrong.', '`dict.get(a, b) != b` treats an unmapped a as consistent, which keeps the check to one line.'],
  code: `def isIsomorphic(s, t):
    st, ts = {}, {}
    for a, b in zip(s, t):
        if st.get(a, b) != b or ts.get(b, a) != a:   # a clash in either direction
            return False
        st[a], ts[b] = b, a
    return True`,
  examples: [
    { label: 'egg / add', input: { s: 'egg', t: 'add' } },
    { label: 'foo / bar', input: { s: 'foo', t: 'bar' } },
    { label: 'Reverse clash', input: { s: 'badc', t: 'baba' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 14), t = text(input, 't', 1, 14)
    if (s.length !== t.length) throw new Error('s and t must have the same length')
    const { frames, push } = recorder()
    const st = new Map<string, string>(), ts = new Map<string, string>()
    const arrs = (i: number, tone: 'found' | 'bad'): ArrayState[] => [{ label: 's', values: s.split(''), tones: { [i]: tone }, pointers: { i } }, { label: 't', values: t.split(''), tones: { [i]: tone } }]
    const aux = (a: string, b: string) => [{ kind: 'map' as const, label: 's → t', entries: [...st.entries()], hot: a }, { kind: 'map' as const, label: 't → s', entries: [...ts.entries()], hot: b }]
    for (let i = 0; i < s.length; i++) {
      const a = s[i], b = t[i]
      if ((st.get(a) ?? b) !== b || (ts.get(b) ?? a) !== a) {
        push({ note: st.has(a) && st.get(a) !== b ? `'${a}' already maps to '${st.get(a)}', not '${b}'. False.` : `'${b}' is already the image of '${ts.get(b)}', so '${a}' can't map to it too. False.`, line: 5, arrays: arrs(i, 'bad'), aux: aux(a, b), vars: { result: 'False' } })
        return frames
      }
      st.set(a, b); ts.set(b, a)
      push({ note: `'${a}' ↔ '${b}' is consistent.`, line: 6, arrays: arrs(i, 'found'), aux: aux(a, b) })
    }
    push({ note: 'Every position agreed with a one-to-one mapping. True.', line: 7, arrays: arrs(-1, 'found'), vars: { result: 'True' } })
    return frames
  },
}
