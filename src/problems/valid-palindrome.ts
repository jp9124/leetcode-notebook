import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const isPalindrome: Problem = {
  id: 125,
  slug: 'valid-palindrome',
  title: 'Valid Palindrome',
  difficulty: 'Easy',
  category: 'String',
  prompt: 'After lowercasing and removing every non-alphanumeric character, does `s` read the same forwards and backwards?',
  intuition: 'Use two pointers moving inward from both ends. Skip anything that isn\'t a letter or digit, and compare the rest case-insensitively. This avoids building a cleaned-up copy of the string.',
  steps: ['l at the start, r at the end.', 'Move l right and r left past non-alphanumeric characters.', 'Compare the lowercased characters. A mismatch means False.', 'Step both inward.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['Keep the l < r guard inside the skip loops, or a string made only of punctuation runs past the ends.'],
  code: `def isPalindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while l < r and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l, r = l + 1, r - 1
    return True`,
  examples: [
    { label: 'Palindrome', input: { s: 'Was it a cat? I saw' } },
    { label: 'Not', input: { s: 'race a car' } },
    { label: 'Punctuated', input: { s: 'No lemon, no melon' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 22)
    const chars = s.split('').map((c) => (c === ' ' ? '␣' : c))
    const isAl = (c: string) => /[a-z0-9]/i.test(c)
    const { frames, push } = recorder()
    let l = 0, r = s.length - 1
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number, t: Record<number, Tone> = {}) => push({ note, line, array: { values: chars, pointers: { l, r }, tones: { ...done, ...t } } })
    snap('Start at both ends.', 2)
    while (l < r) {
      while (l < r && !isAl(s[l])) { done[l] = 'muted'; l++; snap('Skip a non-alphanumeric character on the left.', 5) }
      while (l < r && !isAl(s[r])) { done[r] = 'muted'; r--; snap('Skip a non-alphanumeric character on the right.', 7) }
      if (s[l].toLowerCase() !== s[r].toLowerCase()) {
        snap(`'${s[l]}' ≠ '${s[r]}'. Not a palindrome.`, 9, { [l]: 'bad', [r]: 'bad' })
        frames[frames.length - 1].vars = { result: 'False' }
        return frames
      }
      done[l] = 'found'; done[r] = 'found'
      snap(`'${s[l]}' and '${s[r]}' match (ignoring case).`, 8)
      l++; r--
    }
    snap('The pointers met: it is a palindrome.', 11)
    frames[frames.length - 1].vars = { result: 'True' }
    return frames
  },
}
