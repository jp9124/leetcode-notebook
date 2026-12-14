import type { ArrayState, Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const wordPattern: Problem = {
  id: 290,
  slug: 'word-pattern',
  title: 'Word Pattern',
  difficulty: 'Easy',
  category: 'Hashmap',
  prompt: 'Return whether `s` (words separated by single spaces) follows `pattern`: each letter must map to exactly one word, and each word to exactly one letter.',
  intuition: 'This is the isomorphic-strings check with words in place of characters. Keep a map in each direction so that no letter maps to two words and no word comes from two letters. Check the counts first, because zip stops at the shorter sequence.',
  steps: ['Split s into words. If the count differs from the pattern length, return False.', 'For each (letter, word): if either map disagrees, return False. Otherwise record both directions.', 'Return True.'],
  time: 'O(n + total word length)',
  space: 'O(n)',
  concepts: ['hash-map'],
  pitfalls: ['Without the length check, "aaa" and "dog dog" would pass, because zip silently stops early.', '"abba" with "dog dog dog dog" fails only because of the word → letter map.'],
  code: `def wordPattern(pattern, s):
    words = s.split()
    if len(words) != len(pattern):
        return False
    pw, wp = {}, {}
    for ch, w in zip(pattern, words):
        if pw.get(ch, w) != w or wp.get(w, ch) != ch:   # must be a bijection
            return False
        pw[ch], wp[w] = w, ch
    return True`,
  examples: [
    { label: 'Match', input: { pattern: 'abba', s: 'dog cat cat dog' } },
    { label: 'Mismatch', input: { pattern: 'abba', s: 'dog cat cat fish' } },
    { label: 'Two letters, one word', input: { pattern: 'abba', s: 'dog dog dog dog' } },
  ],
  visualize(input) {
    const pattern = text(input, 'pattern', 1, 10), s = text(input, 's', 1, 60)
    const words = s.split(/\s+/).filter(Boolean)
    const { frames, push } = recorder()
    if (words.length !== pattern.length) { push({ note: `${pattern.length} letters but ${words.length} words. False.`, line: 4, vars: { result: 'False' } }); return frames }
    const pw = new Map<string, string>(), wp = new Map<string, string>()
    const arrs = (i: number, tone: 'found' | 'bad'): ArrayState[] => [{ label: 'pattern', values: pattern.split(''), tones: { [i]: tone } }, { label: 'words', values: words, tones: { [i]: tone } }]
    const aux = (a: string, b: string) => [{ kind: 'map' as const, label: 'letter → word', entries: [...pw.entries()], hot: a }, { kind: 'map' as const, label: 'word → letter', entries: [...wp.entries()], hot: b }]
    for (let i = 0; i < words.length; i++) {
      const ch = pattern[i], w = words[i]
      if ((pw.get(ch) ?? w) !== w || (wp.get(w) ?? ch) !== ch) {
        push({ note: pw.has(ch) && pw.get(ch) !== w ? `'${ch}' already means "${pw.get(ch)}", not "${w}". False.` : `"${w}" already belongs to '${wp.get(w)}'. False.`, line: 8, arrays: arrs(i, 'bad'), aux: aux(ch, w), vars: { result: 'False' } })
        return frames
      }
      pw.set(ch, w); wp.set(w, ch)
      push({ note: `'${ch}' ↔ "${w}" is consistent.`, line: 9, arrays: arrs(i, 'found'), aux: aux(ch, w) })
    }
    push({ note: 'The pattern matches. True.', line: 10, arrays: arrs(-1, 'found'), vars: { result: 'True' } })
    return frames
  },
}
