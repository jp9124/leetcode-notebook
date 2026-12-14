import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const closeStrings: Problem = {
  id: 1657,
  slug: 'determine-if-two-strings-are-close',
  title: 'Determine if Two Strings Are Close',
  difficulty: 'Medium',
  category: 'Hash Map / Set',
  prompt: 'Two strings are "close" if you can turn one into the other using: (1) swapping any two characters, and (2) turning every occurrence of one existing letter into another existing letter, and vice versa. Return whether `word1` and `word2` are close.',
  intuition: 'Ask what the operations can\'t change. Swaps only reorder, so positions don\'t matter, just counts. Operation 2 exchanges the counts of two letters, so it can shuffle counts among letters but never create a new letter. So the strings are close exactly when they use the same set of letters and the same multiset of counts.',
  steps: ['Count the letters of both words.', 'If the two sets of letters differ, return False.', 'Return whether the sorted lists of counts are equal.'],
  time: 'O(n): there are at most 26 counts to sort',
  space: 'O(1) (26 letters)',
  concepts: ['counter', 'sorting'],
  pitfalls: ['Same counts aren\'t enough: "aab" and "bbc" both have counts {1, 2}, but "c" can\'t appear out of nowhere.'],
  code: `from collections import Counter

def closeStrings(word1, word2):
    c1, c2 = Counter(word1), Counter(word2)
    if set(c1) != set(c2):             # op 2 can't invent new letters
        return False
    return sorted(c1.values()) == sorted(c2.values())   # op 2 swaps counts`,
  examples: [
    { label: 'Close', input: { word1: 'cabbba', word2: 'abbccc' } },
    { label: 'New letter', input: { word1: 'aab', word2: 'bbc' } },
    { label: 'Counts differ', input: { word1: 'aabbcc', word2: 'abbccc' } },
  ],
  visualize(input) {
    const a = text(input, 'word1', 1, 14), b = text(input, 'word2', 1, 14)
    const { frames, push } = recorder()
    const count = (w: string) => { const m = new Map<string, number>(); for (const ch of w) m.set(ch, (m.get(ch) ?? 0) + 1); return new Map([...m].sort()) }
    const c1 = count(a), c2 = count(b)
    const maps = () => [{ kind: 'map' as const, label: 'word1 counts', entries: [...c1] }, { kind: 'map' as const, label: 'word2 counts', entries: [...c2] }]
    push({ note: 'Count the letters of each word. Swaps make positions irrelevant, so only counts matter.', line: 4, aux: maps() })
    const k1 = [...c1.keys()].join(''), k2 = [...c2.keys()].join('')
    if (k1 !== k2) {
      push({ note: `The letter sets differ ({${k1}} vs {${k2}}). Operation 2 can't create a letter, so return False.`, line: 6, aux: maps(), vars: { result: 'False' } })
      return frames
    }
    push({ note: `Both words use the letters {${k1}}.`, line: 5, aux: maps() })
    const v1 = [...c1.values()].sort((x, y) => x - y), v2 = [...c2.values()].sort((x, y) => x - y)
    const ok = v1.join() === v2.join()
    push({
      note: ok ? 'The sorted counts match, so operation 2 can reassign them. Close!' : 'The sorted counts differ, so no reassignment can make the words match. Not close.',
      line: 7, aux: [...maps(), { kind: 'row', label: 'sorted counts 1', values: v1 }, { kind: 'row', label: 'sorted counts 2', values: v2 }], vars: { result: ok ? 'True' : 'False' },
    })
    return frames
  },
}
