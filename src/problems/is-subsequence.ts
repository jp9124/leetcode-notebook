import type { ArrayState, Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const isSubsequence: Problem = {
  id: 392,
  slug: 'is-subsequence',
  title: 'Is Subsequence',
  difficulty: 'Easy',
  category: 'Two Pointers',
  prompt: 'Return whether `s` is a subsequence of `t`: that is, whether you can delete some characters of `t` (without reordering) to get `s`.',
  intuition: 'Scan `t` once, keeping a pointer `i` to the next character of `s` you still need. Whenever t\'s character matches s[i], take it and advance. Taking the earliest possible match is always safe, because it leaves the most of `t` for the rest of `s`. `s` is a subsequence if `i` reaches its end.',
  steps: ['i = 0.', 'For each character of t: if i < len(s) and it equals s[i], advance i.', 'Return i == len(s).'],
  time: 'O(len(t))',
  space: 'O(1)',
  concepts: ['two-pointers', 'greedy'],
  pitfalls: ['An empty `s` is a subsequence of anything.', 'Follow-up: for many queries against one `t`, precompute each character\'s positions and binary-search them.'],
  code: `def isSubsequence(s, t):
    i = 0                              # next char of s to match
    for ch in t:
        if i < len(s) and s[i] == ch:
            i += 1
    return i == len(s)`,
  examples: [
    { label: 'Yes', input: { s: 'abc', t: 'ahbgdc' } },
    { label: 'No', input: { s: 'axc', t: 'ahbgdc' } },
  ],
  visualize(input) {
    const s = text(input, 's', 0, 10), t = text(input, 't', 1, 14)
    const { frames, push } = recorder()
    let i = 0
    const used = new Set<number>()
    const arrays = (j: number, hot?: Tone): ArrayState[] => [
      { label: 's', values: s.length ? s.split('') : ['∅'], pointers: i < s.length ? { i } : {}, tones: Object.fromEntries(s.split('').map((_, k) => [k, k < i ? 'found' : k === i ? 'active' : 'muted'])) as Record<number, Tone> },
      { label: 't', values: t.split(''), pointers: j >= 0 ? { j } : {}, tones: { ...Object.fromEntries([...used].map((k) => [k, 'found'])), ...(j >= 0 && hot ? { [j]: hot } : {}) } as Record<number, Tone> },
    ]
    push({ note: 'i points to the next character of s that still needs a match.', line: 2, arrays: arrays(-1), vars: { i } })
    for (let j = 0; j < t.length; j++) {
      if (i < s.length && s[i] === t[j]) { used.add(j); i++; push({ note: `t[${j}] = '${t[j]}' matches the next needed character. Advance i.`, line: 5, arrays: arrays(j, 'found'), vars: { i } }) }
      else push({ note: i < s.length ? `t[${j}] = '${t[j]}' isn't '${s[i]}', so skip it.` : `All of s is matched already. '${t[j]}' is not needed.`, line: 4, arrays: arrays(j, 'muted'), vars: { i } })
    }
    const ok = i === s.length
    push({ note: ok ? 'Every character of s was matched in order. True.' : `Only ${i} of ${s.length} characters matched. False.`, line: 6, arrays: arrays(-1), vars: { i, result: ok ? 'True' : 'False' } })
    return frames
  },
}
