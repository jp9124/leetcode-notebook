import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const countSubstrings: Problem = {
  id: 647,
  slug: 'palindromic-substrings',
  title: 'Palindromic Substrings',
  difficulty: 'Medium',
  category: 'String',
  prompt: 'Return how many substrings of `s` are palindromes. Substrings at different positions count separately, even if they read the same.',
  intuition: 'This is the same expand-around-centre loop as Longest Palindromic Substring, except every successful expansion is a palindrome to count. Each centre contributes one count per step it can expand.',
  steps: ['For each of the 2n − 1 centres, expand while the ends match.', 'Each matching step is one more palindrome: count += 1.'],
  time: 'O(n²)',
  space: 'O(1)',
  concepts: ['expand-center', 'two-pointers'],
  pitfalls: ['Single characters count. "abc" has 3 palindromic substrings.'],
  code: `def countSubstrings(s):
    count = 0
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]:
                count += 1
                l, r = l - 1, r + 1
    return count`,
  examples: [{ label: 'aaa', input: { s: 'aaa' } }, { label: 'abba', input: { s: 'abba' } }, { label: 'abc', input: { s: 'abc' } }],
  visualize(input) {
    const s = text(input, 's', 1, 10)
    const chars = s.split('')
    const { frames, push } = recorder()
    let count = 0
    const found: string[] = []
    for (let i = 0; i < s.length; i++)
      for (const [l0, r0] of [[i, i], [i, i + 1]]) {
        let l = l0, r = r0
        while (l >= 0 && r < s.length && s[l] === s[r]) {
          count++
          found.push(s.slice(l, r + 1))
          push({ note: `"${s.slice(l, r + 1)}" (indices ${l}–${r}) is a palindrome. count = ${count}.`, line: 6, array: { values: chars, window: [l, r], pointers: { l, r }, tones: { [l]: 'found', [r]: 'found' } }, aux: [{ kind: 'list', label: 'found', items: found }], vars: { count } })
          l--; r++
        }
      }
    push({ note: `${count} palindromic substrings.`, line: 8, array: { values: chars }, aux: [{ kind: 'list', label: 'found', items: found }], vars: { result: count } })
    return frames
  },
}
