import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const strStr: Problem = {
  id: 28,
  slug: 'find-the-index-of-the-first-occurrence-in-a-string',
  title: 'Find the Index of the First Occurrence in a String',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Return the index of the first occurrence of `needle` in `haystack`, or −1 if it doesn\'t occur.',
  intuition: 'Slide a window the size of needle across haystack and compare at each start position. There are n − m + 1 possible starts, and each comparison costs up to m, so this is O(n·m) in the worst case. KMP removes the repeated work by precomputing how far the needle can shift after a partial match, giving O(n + m). Mention it in an interview, but the simple scan is what\'s usually expected here.',
  steps: ['For each start i from 0 to n − m:', 'If haystack[i:i + m] == needle, return i.', 'Return −1.'],
  time: 'O(n · m) (O(n + m) with KMP)',
  space: 'O(1) (the slice is O(m) in Python)',
  concepts: ['sliding-window', 'two-pointers'],
  pitfalls: ['The last start position is n − m, so the range is `range(n - m + 1)`.', 'If needle is longer than haystack, the loop never runs and the answer is −1.'],
  code: `def strStr(haystack, needle):
    n, m = len(haystack), len(needle)
    for i in range(n - m + 1):
        if haystack[i:i + m] == needle:   # compare the window starting at i
            return i
    return -1`,
  examples: [
    { label: 'At 0', input: { haystack: 'sadbutsad', needle: 'sad' } },
    { label: 'Absent', input: { haystack: 'leetcode', needle: 'leeto' } },
    { label: 'Middle', input: { haystack: 'mississippi', needle: 'issip' } },
  ],
  visualize(input) {
    const h = text(input, 'haystack', 1, 20), nd = text(input, 'needle', 1, 10)
    const { frames, push } = recorder()
    const n = h.length, m = nd.length
    for (let i = 0; i + m <= n; i++) {
      let j = 0
      while (j < m && h[i + j] === nd[j]) j++
      const tones: Record<number, Tone> = {}
      for (let x = 0; x < j; x++) tones[i + x] = 'found'
      if (j < m) tones[i + j] = 'bad'
      if (j === m) { push({ note: `The window at ${i} matches "${nd}".`, line: 5, array: { label: 'haystack', values: h.split(''), tones, window: [i, i + m - 1] }, vars: { i, result: i } }); return frames }
      push({ note: `Window at ${i}: ${j ? `${j} character${j > 1 ? 's' : ''} match, then` : ''} '${h[i + j]}' ≠ '${nd[j]}'.`, line: 4, array: { label: 'haystack', values: h.split(''), tones, window: [i, i + m - 1] }, vars: { i } })
    }
    push({ note: m > n ? 'The needle is longer than the haystack.' : 'No window matched. Return −1.', line: 6, array: { label: 'haystack', values: h.split('') }, vars: { result: -1 } })
    return frames
  },
}
