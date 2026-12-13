import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const longestPalindrome: Problem = {
  id: 5,
  slug: 'longest-palindromic-substring',
  title: 'Longest Palindromic Substring',
  difficulty: 'Medium',
  category: 'String',
  prompt: 'Return the longest substring of `s` that is a palindrome.',
  intuition: 'A palindrome mirrors around its centre. There are 2n − 1 possible centres: each character (odd length) and each gap between two characters (even length). From each centre, expand outward while both ends match, and keep the longest result.',
  steps: [
    'For each index i, try two centres: (i, i) and (i, i+1).',
    'Expand while l ≥ 0, r < n and s[l] == s[r].',
    'The palindrome is s[l+1 : r]. Keep it if it is the longest so far.',
  ],
  time: 'O(n²)',
  space: 'O(1)',
  concepts: ['expand-center', 'two-pointers'],
  pitfalls: ['Don\'t forget the even-length centres ("abba" has no middle character).', 'When the loop stops, l and r have gone one step too far: the palindrome is s[l+1:r].'],
  code: `def longestPalindrome(s):
    best = ""
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):   # odd and even centres
            while l >= 0 and r < len(s) and s[l] == s[r]:
                l, r = l - 1, r + 1
            if r - l - 1 > len(best):
                best = s[l + 1:r]
    return best`,
  examples: [{ label: 'babad', input: { s: 'babad' } }, { label: 'Even', input: { s: 'cbbd' } }, { label: 'Long', input: { s: 'forgeeksskeeg' } }],
  visualize(input) {
    const s = text(input, 's', 1, 14)
    const chars = s.split('')
    const { frames, push } = recorder()
    let best = '', bs = 0
    const bestT = (): Record<number, Tone> => Object.fromEntries(Array.from({ length: best.length }, (_, k) => [bs + k, 'found' as Tone]))
    for (let i = 0; i < s.length; i++) {
      for (const [l0, r0] of [[i, i], [i, i + 1]]) {
        let l = l0, r = r0
        if (r >= s.length) continue
        const kind = l0 === r0 ? `the character at ${i}` : `the gap after ${i}`
        while (l >= 0 && r < s.length && s[l] === s[r]) {
          push({ note: `Centre on ${kind}: s[${l}] = s[${r}] = '${s[l]}'. Expand.`, line: 6, array: { values: chars, window: [l, r], pointers: { l, r }, tones: { ...bestT(), [l]: 'active', [r]: 'active' } }, vars: { best: `"${best}"` } })
          l--; r++
        }
        const len = r - l - 1
        if (len > best.length) {
          best = s.slice(l + 1, r); bs = l + 1
          push({ note: `"${best}" is the longest palindrome so far.`, line: 8, array: { values: chars, tones: bestT() }, vars: { best: `"${best}"` } })
        } else if (len === 0) push({ note: `Centre on ${kind}: '${s[l0]}' ≠ '${s[r0]}', so no even palindrome here.`, line: 5, array: { values: chars, tones: { ...bestT(), [l0]: 'muted', [r0]: 'muted' } }, vars: { best: `"${best}"` } })
      }
    }
    push({ note: `Longest: "${best}".`, line: 9, array: { values: chars, tones: bestT() }, vars: { result: `"${best}"` } })
    return frames
  },
}
