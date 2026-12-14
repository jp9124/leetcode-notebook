import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const reverseVowels: Problem = {
  id: 345,
  slug: 'reverse-vowels-of-a-string',
  title: 'Reverse Vowels of a String',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Reverse only the vowels (`a e i o u`, either case) in `s`, leaving every other character where it is.',
  intuition: 'This is the classic two-pointer reversal, but each pointer skips over consonants. The left pointer finds the next vowel from the left, the right pointer the next vowel from the right, and they swap. Stop when they meet.',
  steps: ['Copy s into a list, since strings are immutable. Put l at the start and r at the end.', 'If chars[l] isn\'t a vowel, move l right. Else if chars[r] isn\'t a vowel, move r left.', 'Otherwise swap them and move both pointers inward.'],
  time: 'O(n)',
  space: 'O(n) for the character list',
  concepts: ['two-pointers', 'hash-set'],
  pitfalls: ['Uppercase vowels count too.', 'Strings are immutable in Python, Java and JS, so swap inside a list or char array.'],
  code: `def reverseVowels(s):
    vowels = set('aeiouAEIOU')
    chars = list(s)
    l, r = 0, len(chars) - 1
    while l < r:
        if chars[l] not in vowels:
            l += 1
        elif chars[r] not in vowels:
            r -= 1
        else:
            chars[l], chars[r] = chars[r], chars[l]
            l += 1
            r -= 1
    return ''.join(chars)`,
  examples: [
    { label: 'hello', input: { s: 'hello' } },
    { label: 'Mixed case', input: { s: 'IceCreAm' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 16)
    const chars = s.split(''), V = new Set('aeiouAEIOU')
    const { frames, push } = recorder()
    const swapped = new Set<number>()
    let l = 0, r = chars.length - 1
    const arr = (hot: Record<number, Tone> = {}) => ({
      values: [...chars], pointers: { l, r },
      tones: { ...Object.fromEntries(chars.map((c, i) => [i, swapped.has(i) ? 'found' : V.has(c) ? 'compare' : 'muted'])), ...hot } as Record<number, Tone>,
    })
    push({ note: 'Vowels are highlighted. l starts at the left end, r at the right end.', line: 4, array: arr(), vars: { l, r } })
    while (l < r) {
      if (!V.has(chars[l])) { push({ note: `'${chars[l]}' isn't a vowel, so move l right.`, line: 7, array: arr({ [l]: 'bad' }), vars: { l, r } }); l++ }
      else if (!V.has(chars[r])) { push({ note: `'${chars[r]}' isn't a vowel, so move r left.`, line: 9, array: arr({ [r]: 'bad' }), vars: { l, r } }); r-- }
      else {
        [chars[l], chars[r]] = [chars[r], chars[l]]; swapped.add(l); swapped.add(r)
        push({ note: `Both are vowels: swap '${chars[r]}' and '${chars[l]}'.`, line: 11, array: arr({ [l]: 'active', [r]: 'active' }), vars: { l, r } })
        l++; r--
      }
    }
    push({ note: `The pointers met. Result: "${chars.join('')}".`, line: 14, array: { values: [...chars], tones: Object.fromEntries([...swapped].map((i) => [i, 'found'])) as Record<number, Tone> }, vars: { result: chars.join('') } })
    return frames
  },
}
