import type { ArrayState, Problem, Tone } from '../types'
import { integer, recorder, text } from '../viz/helpers'

export const maxVowels: Problem = {
  id: 1456,
  slug: 'maximum-number-of-vowels-in-a-substring-of-given-length',
  title: 'Maximum Number of Vowels in a Substring of Given Length',
  difficulty: 'Medium',
  category: 'Sliding Window',
  prompt: 'Return the largest number of vowels (`a e i o u`) in any substring of `s` with length `k`.',
  intuition: 'This is a fixed-size sliding window that tracks a count instead of a sum. Count the vowels in the first k characters. Each slide changes the count by at most one: +1 if the entering character is a vowel, −1 if the leaving one was.',
  steps: ['count = vowels in s[:k]. best = count.', 'For each i from k on: add 1 if s[i] is a vowel, subtract 1 if s[i − k] was.', 'Track the maximum count.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['sliding-window', 'hash-set'],
  pitfalls: ['In Python, True and False act as 1 and 0, so `(a in V) - (b in V)` is the change in the count. Other languages need an explicit conversion.'],
  code: `def maxVowels(s, k):
    vowels = set('aeiou')
    count = sum(ch in vowels for ch in s[:k])
    best = count
    for i in range(k, len(s)):
        count += (s[i] in vowels) - (s[i - k] in vowels)
        best = max(best, count)
    return best`,
  examples: [
    { label: 'Classic', input: { s: 'abciiidef', k: 3 } },
    { label: 'Spread out', input: { s: 'leetcode', k: 3 } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 16), k = integer(input, 'k', 1, s.length)
    const V = new Set('aeiou'), c = s.split('')
    const { frames, push } = recorder()
    const view = (lo: number, hi: number, extra: Record<number, Tone> = {}): ArrayState => ({ values: c, window: [lo, hi], tones: { ...Object.fromEntries(c.map((ch, i) => [i, V.has(ch) ? 'compare' : 'muted'])), ...extra } as Record<number, Tone> })
    let count = c.slice(0, k).filter((ch) => V.has(ch)).length, best = count
    push({ note: `The first window has ${count} vowel${count === 1 ? '' : 's'}.`, line: 3, array: view(0, k - 1), vars: { count, best } })
    for (let i = k; i < c.length; i++) {
      const add = V.has(c[i]) ? 1 : 0, drop = V.has(c[i - k]) ? 1 : 0
      count += add - drop
      push({ note: `'${c[i]}' enters (${add ? '+1' : '+0'}) and '${c[i - k]}' leaves (${drop ? '−1' : '−0'}): count = ${count}.`, line: 6, array: view(i - k + 1, i, { [i]: 'active', [i - k]: 'bad' }), vars: { count, best } })
      if (count > best) { best = count; push({ note: `New best: ${best}.`, line: 7, array: view(i - k + 1, i, { [i]: 'found' }), vars: { count, best } }) }
      if (best === k) { push({ note: `Every character in the window is a vowel. It can't get better than ${k}.`, line: 7, array: view(i - k + 1, i), vars: { count, best } }); break }
    }
    push({ note: `Most vowels in any window of length ${k}: ${best}.`, line: 8, array: { values: c, tones: Object.fromEntries(c.map((ch, i) => [i, V.has(ch) ? 'compare' : 'muted'])) as Record<number, Tone> }, vars: { result: best } })
    return frames
  },
}
