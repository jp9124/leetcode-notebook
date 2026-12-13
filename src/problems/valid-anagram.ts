import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const isAnagram: Problem = {
  id: 242,
  slug: 'valid-anagram',
  title: 'Valid Anagram',
  difficulty: 'Easy',
  category: 'String',
  prompt: 'Return `true` if `t` is an anagram of `s`, i.e. it uses exactly the same letters the same number of times.',
  intuition: 'Count letters: +1 for each letter of s, −1 for each letter of t. If they are anagrams, every count ends at exactly 0.',
  steps: ['Different lengths → False.', 'Walk both strings together: count[a] += 1, count[b] −= 1.', 'Every count must be 0.'],
  time: 'O(n)',
  space: 'O(alphabet)',
  concepts: ['hash-map', 'counter'],
  pitfalls: ['One-liners: Counter(s) == Counter(t), or sorted(s) == sorted(t) (O(n log n)).'],
  code: `def isAnagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for a, b in zip(s, t):
        count[a] = count.get(a, 0) + 1
        count[b] = count.get(b, 0) - 1
    return all(v == 0 for v in count.values())`,
  examples: [
    { label: 'Anagram', input: { s: 'anagram', t: 'nagaram' } },
    { label: 'Not', input: { s: 'rat', t: 'car' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 12), t = text(input, 't', 1, 12)
    const { frames, push } = recorder()
    if (s.length !== t.length) { push({ note: 'The lengths differ, so they can\'t be anagrams.', line: 3, vars: { result: 'False' } }); return frames }
    const count: Record<string, number> = {}
    const map = (hot?: string) => ({ kind: 'map' as const, label: 'count (s adds, t subtracts)', entries: Object.entries(count) as [string, number][], hot })
    const arrs = (i?: number) => [
      { label: 's', values: s.split(''), tones: i !== undefined ? { [i]: 'active' as const } : {} },
      { label: 't', values: t.split(''), tones: i !== undefined ? { [i]: 'compare' as const } : {} },
    ]
    push({ note: 'Same length. Tally the letters.', line: 4, arrays: arrs(), aux: [map()] })
    for (let i = 0; i < s.length; i++) {
      count[s[i]] = (count[s[i]] ?? 0) + 1
      count[t[i]] = (count[t[i]] ?? 0) - 1
      push({ note: `+1 for '${s[i]}', −1 for '${t[i]}'.`, line: 7, arrays: arrs(i), aux: [map(t[i])] })
    }
    const bad = Object.entries(count).filter(([, v]) => v !== 0)
    push({ note: bad.length ? `Not balanced: ${bad.map(([c, v]) => `'${c}' ${v > 0 ? '+' : ''}${v}`).join(', ')}.` : 'Every count is 0: it is an anagram.', line: 8, arrays: arrs(), aux: [map(bad[0]?.[0])], vars: { result: bad.length ? 'False' : 'True' } })
    return frames
  },
}
