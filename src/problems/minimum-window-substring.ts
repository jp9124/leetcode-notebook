import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const minWindow: Problem = {
  id: 76,
  slug: 'minimum-window-substring',
  title: 'Minimum Window Substring',
  difficulty: 'Hard',
  category: 'String',
  prompt: 'Return the smallest substring of `s` that contains every character of `t` (duplicates included). Return "" if there isn\'t one.',
  intuition: 'Grow a window to the right until it covers all of t, then shrink it from the left as far as it stays valid, recording each valid window. `need` counts how many of each character are still owed, and `missing` counts the total owed. When missing hits 0 the window is valid, so start shrinking.',
  steps: [
    'need = Counter(t), missing = len(t).',
    'Expand right: if need[ch] > 0, this character pays off a debt (missing −= 1). Always need[ch] −= 1 (negative means surplus).',
    'While missing == 0: record the window, then give back s[left] (need += 1). If it becomes owed again, missing += 1. Move left forward.',
  ],
  time: 'O(|s| + |t|)',
  space: 'O(alphabet)',
  concepts: ['sliding-window', 'counter', 'hash-map'],
  pitfalls: ['Track the window\'s start and length rather than slicing the string each time.', 'Negative need values (surplus characters) are what let the window shrink safely.'],
  code: `from collections import Counter

def minWindow(s, t):
    need = Counter(t)
    missing = len(t)               # chars of t still uncovered
    left = start = 0
    best = float('inf')
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:        # window covers t: shrink it
            if right - left + 1 < best:
                best, start = right - left + 1, left
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1
            left += 1
    return "" if best == float('inf') else s[start:start + best]`,
  examples: [
    { label: 'Classic', input: { s: 'ADOBECODEBANC', t: 'ABC' } },
    { label: 'Duplicates', input: { s: 'AAFBCAB', t: 'AAB' } },
    { label: 'Impossible', input: { s: 'a', t: 'aa' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 15)
    const t = text(input, 't', 1, 8)
    const chars = s.split('')
    const { frames, push } = recorder()
    const need: Record<string, number> = {}
    for (const c of t) need[c] = (need[c] ?? 0) + 1
    let missing = t.length, left = 0, start = 0, best = Infinity
    const map = (hot?: string) => ({ kind: 'map' as const, label: 'need (owed; negative = surplus)', entries: Object.entries(need).filter(([c]) => t.includes(c)) as [string, number][], hot })
    const bestTones = (): Record<number, Tone> => (best === Infinity ? {} : Object.fromEntries(Array.from({ length: best }, (_, k) => [start + k, 'found' as Tone])))
    const snap = (note: string, line: number, right: number, hot?: string, cur: Tone = 'active') =>
      push({ note, line, array: { values: chars, window: left <= right ? [left, right] : undefined, pointers: { left, right }, tones: { ...bestTones(), [right]: cur } }, aux: [map(hot)], vars: { missing, best: best === Infinity ? '∞' : best } })
    for (let right = 0; right < s.length; right++) {
      const ch = s[right]
      const pays = (need[ch] ?? 0) > 0
      if (pays) missing--
      need[ch] = (need[ch] ?? 0) - 1
      snap(pays ? `'${ch}' pays off a debt. missing = ${missing}.` : `'${ch}' isn't needed (or is surplus).`, pays ? 10 : 11, right, ch)
      while (missing === 0) {
        if (right - left + 1 < best) { best = right - left + 1; start = left; snap(`The window covers t! New smallest: "${s.slice(left, right + 1)}" (length ${best}).`, 14, right, undefined, 'found') }
        const out = s[left]
        need[out] = (need[out] ?? 0) + 1
        if (need[out] > 0) missing++
        left++
        snap(need[out] > 0 ? `Drop '${out}': now it is owed again (missing = ${missing}). Stop shrinking.` : `Drop '${out}': it was surplus, so the window is still valid. Keep shrinking.`, need[out] > 0 ? 17 : 18, right, out)
      }
    }
    const ans = best === Infinity ? '' : s.slice(start, start + best)
    push({ note: ans ? `Smallest window: "${ans}".` : 'No window contains all of t.', line: 19, array: { values: chars, tones: bestTones() }, vars: { result: `"${ans}"` } })
    return frames
  },
}
