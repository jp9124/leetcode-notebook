import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const findAnagrams: Problem = {
  id: 438,
  slug: 'find-all-anagrams-in-a-string',
  title: 'Find All Anagrams in a String',
  difficulty: 'Medium',
  category: 'Sliding Window',
  prompt: 'Return every start index in `s` of a substring that is an anagram of `p`.',
  intuition: 'An anagram of p has length |p| and the same letter counts. Slide a window of exactly |p| characters across s, keeping the window\'s counts up to date: add the character entering on the right and remove the one leaving on the left. Whenever the window\'s counts equal p\'s, record the start. Each step does O(1) count updates, and comparing two 26-letter counters costs O(26).',
  steps: ['need = Counter(p). window = Counter().', 'For each i: add s[i]. If i ≥ k, remove s[i − k], deleting its key when the count reaches 0.', 'If window == need, record i − k + 1.'],
  time: 'O(n · 26)',
  space: 'O(26)',
  concepts: ['sliding-window', 'counter'],
  pitfalls: ['Delete keys whose count drops to 0, so that Counter equality isn\'t confused by zero entries. (Python 3.10+ ignores them, but other languages need care.)', 'A "matches" counter that tracks how many letters have equal counts makes each step O(1).'],
  code: `from collections import Counter

def findAnagrams(s, p):
    k = len(p)
    need, window = Counter(p), Counter()
    out = []
    for i, ch in enumerate(s):
        window[ch] += 1
        if i >= k:                     # slide: drop the character that left
            old = s[i - k]
            window[old] -= 1
            if window[old] == 0:
                del window[old]
        if window == need:
            out.append(i - k + 1)
    return out`,
  examples: [
    { label: 'cbaebabacd', input: { s: 'cbaebabacd', p: 'abc' } },
    { label: 'Overlapping', input: { s: 'abab', p: 'ab' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 24), p = text(input, 'p', 1, 8)
    const k = p.length
    const { frames, push } = recorder()
    const need = new Map<string, number>(); for (const ch of p) need.set(ch, (need.get(ch) ?? 0) + 1)
    const win = new Map<string, number>()
    const out: number[] = []
    const eq = () => win.size === need.size && [...need].every(([c, v]) => win.get(c) === v)
    for (let i = 0; i < s.length; i++) {
      win.set(s[i], (win.get(s[i]) ?? 0) + 1)
      if (i >= k) { const old = s[i - k]; win.set(old, win.get(old)! - 1); if (!win.get(old)) win.delete(old) }
      const lo = Math.max(0, i - k + 1)
      const match = i >= k - 1 && eq()
      if (match) out.push(i - k + 1)
      const tones: Record<number, Tone> = {}
      for (let x = lo; x <= i; x++) tones[x] = match ? 'found' : 'active'
      push({ note: match ? `The window "${s.slice(lo, i + 1)}" has the same letter counts as "${p}": record ${lo}.` : i < k - 1 ? `Fill the window: add '${s[i]}'.` : `Slide: the window "${s.slice(lo, i + 1)}" doesn't match.`, line: match ? 15 : i >= k ? 13 : 8, array: { values: s.split(''), tones, window: [lo, i] }, aux: [{ kind: 'map', label: 'window', entries: [...win.entries()].sort() }, { kind: 'map', label: 'need', entries: [...need.entries()].sort() }, { kind: 'row', label: 'out', values: [...out] }] })
    }
    push({ note: `Anagrams start at [${out.join(', ')}].`, line: 16, array: { values: s.split('') }, vars: { result: JSON.stringify(out) } })
    return frames
  },
}
