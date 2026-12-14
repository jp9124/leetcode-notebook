import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const canConstruct: Problem = {
  id: 383,
  slug: 'ransom-note',
  title: 'Ransom Note',
  difficulty: 'Easy',
  category: 'Hashmap',
  prompt: 'Return whether `ransomNote` can be built from the letters of `magazine`, using each magazine letter at most once.',
  intuition: 'Count how many of each letter the magazine provides, then spend those counts on the note\'s letters. If any letter runs out, the note can\'t be built. Order doesn\'t matter, so only the counts are needed.',
  steps: ['have = Counter(magazine).', 'For each letter of the note: if have[ch] == 0, return False. Otherwise have[ch] −= 1.', 'Return True.'],
  time: 'O(|note| + |magazine|)',
  space: 'O(1): at most 26 letters',
  concepts: ['counter', 'hash-map'],
  pitfalls: ['A set doesn\'t work. "aa" needs two copies of a.', '`not Counter(ransomNote) - Counter(magazine)` is a one-line alternative.'],
  code: `from collections import Counter

def canConstruct(ransomNote, magazine):
    have = Counter(magazine)
    for ch in ransomNote:
        if have[ch] == 0:              # no copy of ch left to cut out
            return False
        have[ch] -= 1
    return True`,
  examples: [
    { label: 'Not enough', input: { ransomNote: 'aa', magazine: 'ab' } },
    { label: 'Enough', input: { ransomNote: 'aa', magazine: 'aab' } },
  ],
  visualize(input) {
    const note = text(input, 'ransomNote', 1, 16), mag = text(input, 'magazine', 1, 20)
    const { frames, push } = recorder()
    const have = new Map<string, number>()
    for (const ch of mag) have.set(ch, (have.get(ch) ?? 0) + 1)
    const entries = () => [...have.entries()].sort().map(([k, v]) => [k, v] as [string, number])
    push({ note: 'Count the letters the magazine provides.', line: 4, array: { label: 'ransomNote', values: note.split('') }, aux: [{ kind: 'map', label: 'have', entries: entries() }] })
    for (let i = 0; i < note.length; i++) {
      const ch = note[i]
      if (!have.get(ch)) { push({ note: `No '${ch}' left in the magazine. False.`, line: 7, array: { label: 'ransomNote', values: note.split(''), tones: { [i]: 'bad' } }, aux: [{ kind: 'map', label: 'have', entries: entries(), hot: ch }], vars: { result: 'False' } }); return frames }
      have.set(ch, have.get(ch)! - 1)
      push({ note: `Use one '${ch}'. ${have.get(ch)} left.`, line: 8, array: { label: 'ransomNote', values: note.split(''), tones: { ...Object.fromEntries([...Array(i).keys()].map((x) => [x, 'found'])), [i]: 'active' } }, aux: [{ kind: 'map', label: 'have', entries: entries(), hot: ch }] })
    }
    push({ note: 'Every letter of the note was found. True.', line: 9, array: { label: 'ransomNote', values: note.split(''), tones: Object.fromEntries(note.split('').map((_, x) => [x, 'found'])) }, vars: { result: 'True' } })
    return frames
  },
}
