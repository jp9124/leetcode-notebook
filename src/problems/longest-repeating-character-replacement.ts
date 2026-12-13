import type { Problem } from '../types'
import { integer, recorder, text } from '../viz/helpers'

export const characterReplacement: Problem = {
  id: 424,
  slug: 'longest-repeating-character-replacement',
  title: 'Longest Repeating Character Replacement',
  difficulty: 'Medium',
  category: 'String',
  prompt: 'Given an uppercase string `s` and an integer `k`, you may change at most k characters. Return the length of the longest substring that can be made of one repeated letter.',
  intuition: 'A window can be made uniform when (window length − count of its most common letter) ≤ k: every other letter gets replaced. Slide a window and track the letter counts. When the window needs more than k replacements, shrink it from the left.',
  steps: [
    'Grow the window to the right, updating counts and `maxf` (the highest count of any one letter).',
    'While length − maxf > k, drop s[left] from the counts and move left forward.',
    'Record the best window length.',
  ],
  time: 'O(n)',
  space: 'O(26)',
  concepts: ['sliding-window', 'hash-map'],
  pitfalls: [
    'maxf is never decreased when the window shrinks. That is safe: a stale maxf can only keep the window the same size, and only a genuinely higher count can grow `best`.',
  ],
  code: `def characterReplacement(s, k):
    count = {}
    left = maxf = best = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        maxf = max(maxf, count[ch])
        while (right - left + 1) - maxf > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
  examples: [
    { label: 'AABABBA, k=1', input: { s: 'AABABBA', k: 1 } },
    { label: 'ABAB, k=2', input: { s: 'ABAB', k: 2 } },
    { label: 'Longer', input: { s: 'ABBBCBBAAB', k: 2 } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 14)
    const k = integer(input, 'k', 0, s.length)
    const chars = s.split('')
    const { frames, push } = recorder()
    const count: Record<string, number> = {}
    let left = 0, maxf = 0, best = 0
    const map = (hot?: string) => ({ kind: 'map' as const, label: 'count (in window)', entries: Object.entries(count).filter(([, v]) => v > 0) as [string, number][], hot })
    const snap = (note: string, line: number, right: number, hot?: string, tone: 'active' | 'bad' | 'found' = 'active') =>
      push({ note, line, array: { values: chars, window: [left, right], pointers: { left, right }, tones: { [right]: tone } }, aux: [map(hot)], vars: { k, maxf, best, 'needs replacing': right - left + 1 - maxf } })
    for (let right = 0; right < s.length; right++) {
      const ch = s[right]
      count[ch] = (count[ch] ?? 0) + 1
      maxf = Math.max(maxf, count[ch])
      snap(`Add '${ch}'. The most common letter appears ${maxf} times, so ${right - left + 1 - maxf} of ${right - left + 1} need replacing.`, 6, right, ch)
      while (right - left + 1 - maxf > k) {
        count[s[left]]--
        left++
        snap(`Too many to replace (> ${k}). Shrink from the left.`, 9, right, undefined, 'bad')
      }
      best = Math.max(best, right - left + 1)
      snap(`The window is valid at length ${right - left + 1}. best = ${best}.`, 10, right, undefined, 'found')
    }
    push({ note: `Longest = ${best}.`, line: 11, array: { values: chars }, vars: { result: best } })
    return frames
  },
}
