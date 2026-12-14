import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const longestPalindromeBuild: Problem = {
  id: 409,
  slug: 'longest-palindrome',
  title: 'Longest Palindrome',
  difficulty: 'Easy',
  category: 'String',
  prompt: 'Return the length of the longest palindrome that can be built from the letters of `s`. Letters are case-sensitive, and each can be used once.',
  intuition: 'A palindrome is made of mirrored pairs plus at most one letter in the middle. Every letter contributes all of its pairs (count // 2 × 2). If any letter has an odd count, one leftover can sit in the middle for +1.',
  steps: ['Count the letters.', 'Add count // 2 × 2 for each letter, and note whether any count is odd.', 'Add 1 if one was odd.'],
  time: 'O(n)',
  space: 'O(alphabet)',
  concepts: ['counter', 'greedy'],
  pitfalls: ['Odd counts still contribute their pairs: 3 a\'s give 2, plus maybe the middle.', 'Only one middle letter is allowed, however many letters have odd counts.'],
  code: `from collections import Counter

def longestPalindrome(s):
    length, odd = 0, False
    for c in Counter(s).values():
        length += c // 2 * 2           # use every pair
        if c % 2:
            odd = True
    return length + odd                # one odd letter can sit in the middle`,
  examples: [
    { label: 'abccccdd', input: { s: 'abccccdd' } },
    { label: 'Single', input: { s: 'a' } },
    { label: 'Case matters', input: { s: 'AaBbbb' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 30)
    const { frames, push } = recorder()
    const cnt = new Map<string, number>()
    for (const ch of s) cnt.set(ch, (cnt.get(ch) ?? 0) + 1)
    let length = 0, odd = false
    const used: [string, number][] = []
    for (const [ch, c] of cnt) {
      length += Math.floor(c / 2) * 2
      if (c % 2) odd = true
      used.push([ch, c])
      push({ note: `'${ch}' appears ${c} time${c > 1 ? 's' : ''}: use ${Math.floor(c / 2) * 2}${c % 2 ? ', with one left over for the middle' : ''}.`, line: c % 2 ? 8 : 6, aux: [{ kind: 'map', label: 'counts', entries: used.map(([k, v]) => [k, v]), hot: ch }], vars: { length, odd: odd ? 'True' : 'False' } })
    }
    const res = length + (odd ? 1 : 0)
    push({ note: odd ? `${length} letters in pairs, plus 1 in the middle = ${res}.` : `${length} letters, all in pairs.`, line: 9, aux: [{ kind: 'map', label: 'counts', entries: used }], vars: { result: res } })
    return frames
  },
}
