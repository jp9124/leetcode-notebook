import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const checkInclusion: Problem = {
  id: 567,
  slug: 'permutation-in-string',
  title: 'Permutation in String',
  difficulty: 'Medium',
  category: 'Sliding Window',
  prompt: 'Return `true` if some permutation of `s1` appears as a contiguous substring of `s2`.',
  intuition: 'A permutation of s1 is just any string with the same letter counts. So slide a window exactly len(s1) wide across s2, keeping its letter counts up to date (add the new right character, drop the old left one), and compare with s1\'s counts.',
  steps: ['need = counts of s1; window = counts of the first k characters of s2.', 'Slide one step: add s2[i], remove s2[i − k].', 'If the counts are equal, return True.'],
  time: 'O(n · 26) with Counter comparisons, or O(n) by tracking how many letters match',
  space: 'O(26)',
  concepts: ['sliding-window', 'counter'],
  pitfalls: ['Since Python 3.10, Counter equality ignores zero counts. On older versions, delete keys whose count drops to 0.'],
  code: `from collections import Counter

def checkInclusion(s1, s2):
    k = len(s1)
    need = Counter(s1)
    window = Counter(s2[:k])
    if window == need:
        return True
    for i in range(k, len(s2)):
        window[s2[i]] += 1           # add the new right char
        window[s2[i - k]] -= 1       # drop the old left char
        if window == need:
            return True
    return False`,
  examples: [{ label: 'Found', input: { s1: 'ab', s2: 'eidbaooo' } }, { label: 'Not found', input: { s1: 'ab', s2: 'eidboaoo' } }, { label: 'Longer', input: { s1: 'abc', s2: 'xxbcxcabx' } }],
  visualize(input) {
    const s1 = text(input, 's1', 1, 6), s2 = text(input, 's2', 1, 14)
    const k = s1.length
    const chars = s2.split('')
    const { frames, push } = recorder()
    const need: Record<string, number> = {}
    for (const c of s1) need[c] = (need[c] ?? 0) + 1
    if (k > s2.length) { push({ note: 's1 is longer than s2.', line: 4, vars: { result: 'False' } }); return frames }
    const win: Record<string, number> = {}
    for (const c of s2.slice(0, k)) win[c] = (win[c] ?? 0) + 1
    const eq = () => Object.keys({ ...need, ...win }).every((c) => (need[c] ?? 0) === (win[c] ?? 0))
    const ent = (m: Record<string, number>) => Object.entries(m).filter(([, v]) => v) as [string, number][]
    const snap = (note: string, line: number, i: number, ok = false) =>
      push({ note, line, array: { values: chars, window: [i - k + 1, i], tones: Object.fromEntries(Array.from({ length: k }, (_, x) => [i - k + 1 + x, ok ? 'found' : 'compare'])) }, aux: [{ kind: 'map', label: 'need (s1)', entries: ent(need) }, { kind: 'map', label: 'window', entries: ent(win) }] })
    if (eq()) { snap('The very first window already matches.', 8, k - 1, true); frames[frames.length - 1].vars = { result: 'True' }; return frames }
    snap(`The first window "${s2.slice(0, k)}" doesn't match.`, 7, k - 1)
    for (let i = k; i < s2.length; i++) {
      win[s2[i]] = (win[s2[i]] ?? 0) + 1
      win[s2[i - k]]--
      const ok = eq()
      snap(ok ? `"${s2.slice(i - k + 1, i + 1)}" has exactly s1's letters. It's a permutation!` : `Slide: add '${s2[i]}', drop '${s2[i - k]}'. "${s2.slice(i - k + 1, i + 1)}" doesn't match.`, ok ? 13 : 12, i, ok)
      if (ok) { frames[frames.length - 1].vars = { result: 'True' }; return frames }
    }
    snap('No window matched.', 14, s2.length - 1)
    frames[frames.length - 1].vars = { result: 'False' }
    return frames
  },
}
