import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const reverseWords: Problem = {
  id: 151,
  slug: 'reverse-words-in-a-string',
  title: 'Reverse Words in a String',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Return the words of `s` in reverse order, joined by single spaces. `s` may have leading, trailing or repeated spaces, and none of them should appear in the output.',
  intuition: 'Two jobs: clean up the spacing, then reverse. `split()` with no argument does the first job for free, since it splits on any run of whitespace and drops empty pieces. Reversing the resulting list in place with two pointers does the second. Join with single spaces.',
  steps: ['words = s.split() gives the words with every extra space gone.', 'Swap words[l] and words[r], moving inward until the pointers meet.', 'Join with one space between words.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['two-pointers'],
  pitfalls: ['`s.split(" ")` (with an explicit separator) keeps empty strings between repeated spaces. Use the no-argument form, or skip empty pieces yourself.'],
  code: `def reverseWords(s):
    words = s.split()             # any run of spaces; no empty strings
    l, r = 0, len(words) - 1
    while l < r:
        words[l], words[r] = words[r], words[l]
        l += 1
        r -= 1
    return ' '.join(words)`,
  examples: [
    { label: 'Simple', input: { s: 'the sky is blue' } },
    { label: 'Extra spaces', input: { s: '  hello   world  ' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 30)
    const words = s.split(/\s+/).filter(Boolean)
    if (!words.length) throw new Error('"s" must contain at least one word')
    const { frames, push } = recorder()
    push({ note: 'The raw string, with its extra spaces shown as ␣.', line: 2, array: { label: 's', values: s.split('').map((c) => (c === ' ' ? '␣' : c)) } })
    let l = 0, r = words.length - 1
    push({ note: `split() drops every run of spaces and leaves ${words.length} word${words.length === 1 ? '' : 's'}.`, line: 3, array: { label: 'words', values: [...words], pointers: { l, r } }, vars: { l, r } })
    while (l < r) {
      [words[l], words[r]] = [words[r], words[l]]
      push({ note: `Swap "${words[r]}" and "${words[l]}".`, line: 5, array: { label: 'words', values: [...words], pointers: { l, r }, tones: { [l]: 'active', [r]: 'active' } }, vars: { l, r } })
      l++; r--
    }
    push({ note: `Join with single spaces: "${words.join(' ')}".`, line: 8, array: { label: 'words', values: [...words], tones: Object.fromEntries(words.map((_, i) => [i, 'found'])) }, vars: { result: words.join(' ') } })
    return frames
  },
}
