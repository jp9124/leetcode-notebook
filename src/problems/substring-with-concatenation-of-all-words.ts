import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const findSubstring: Problem = {
  id: 30,
  slug: 'substring-with-concatenation-of-all-words',
  title: 'Substring with Concatenation of All Words',
  difficulty: 'Hard',
  category: 'Sliding Window',
  prompt: 'All `words` have the same length L. Return every start index in `s` of a substring that is some ordering of all the words concatenated together, each used exactly once.',
  intuition: 'Since every word has length L, cut s into L-sized chunks. A match must start at an offset from 0 to L − 1 and then run in steps of L, so do one sliding window per offset, where each window step is a whole word. Add the next chunk. A chunk that isn\'t a word resets the window. If the chunk now appears more often than it does in words, drop chunks from the left until it doesn\'t. Whenever the window holds exactly k words, it is a match.',
  steps: ['need = Counter(words). For each offset in 0 … L − 1:', 'Step hi through s in jumps of L, taking chunk w = s[hi:hi+L].', 'If w is not a word, reset the window after it. Otherwise add it, and shrink from the left while seen[w] > need[w].', 'If the window holds k words, record lo.'],
  time: 'O(L · (n / L)) = O(n) window steps, each slicing O(L)',
  space: 'O(k)',
  concepts: ['sliding-window', 'counter'],
  pitfalls: ['Words can repeat (["word","word"]), so compare counts, not a set.', 'A brute force that checks every start index re-counts k words each time, giving O(n · k · L).'],
  code: `from collections import Counter

def findSubstring(s, words):
    L, k = len(words[0]), len(words)
    need = Counter(words)
    out = []
    for off in range(L):               # one sliding window per alignment
        lo, seen, used = off, Counter(), 0
        for hi in range(off, len(s) - L + 1, L):
            w = s[hi:hi + L]
            if w not in need:          # a foreign word breaks the window
                lo, seen, used = hi + L, Counter(), 0
                continue
            seen[w] += 1
            used += 1
            while seen[w] > need[w]:   # too many copies of w: shrink from the left
                seen[s[lo:lo + L]] -= 1
                used -= 1
                lo += L
            if used == k:
                out.append(lo)
    return sorted(out)`,
  examples: [
    { label: 'foo bar', input: { s: 'barfoothefoobarman', words: ['foo', 'bar'] } },
    { label: 'Three words', input: { s: 'barfoofoobarthefoobarman', words: ['bar', 'foo', 'the'] } },
    { label: 'Repeated word', input: { s: 'wordgoodgoodgoodbestword', words: ['word', 'good', 'best', 'word'] } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 30)
    const words = input?.words
    if (!Array.isArray(words) || words.length < 1 || words.length > 5 || !words.every((w) => typeof w === 'string' && w.length >= 1 && w.length === words[0].length && w.length <= 5)) throw new Error('"words" must be 1–5 strings of the same length (up to 5)')
    const L = words[0].length, k = words.length
    const need = new Map<string, number>(); words.forEach((w: string) => need.set(w, (need.get(w) ?? 0) + 1))
    const { frames, push } = recorder()
    const out: number[] = []
    const chars = s.split('')
    const snap = (note: string, line: number, lo: number, hi: number, seen: Map<string, number>, bad = false) => {
      const tones: Record<number, Tone> = {}
      for (let x = lo; x < hi + L && x < s.length; x++) tones[x] = x >= hi ? (bad ? 'bad' : 'active') : 'compare'
      push({ note, line, array: { values: chars, tones, pointers: { lo: Math.min(lo, s.length - 1), hi } }, aux: [{ kind: 'map', label: 'seen', entries: [...seen.entries()].filter(([, c]) => c > 0) }, { kind: 'row', label: 'matches', values: [...out] }] })
    }
    for (let off = 0; off < L; off++) {
      let lo = off, used = 0
      let seen = new Map<string, number>()
      for (let hi = off; hi + L <= s.length; hi += L) {
        const w = s.slice(hi, hi + L)
        if (!need.has(w)) { lo = hi + L; seen = new Map(); used = 0; snap(`"${w}" isn't one of the words. Restart the window after it.`, 12, hi, hi, seen, true); continue }
        seen.set(w, (seen.get(w) ?? 0) + 1); used++
        let shrunk = 0
        while ((seen.get(w) ?? 0) > need.get(w)!) { const d = s.slice(lo, lo + L); seen.set(d, seen.get(d)! - 1); used--; lo += L; shrunk++ }
        if (shrunk) snap(`One "${w}" too many: drop ${shrunk} word${shrunk > 1 ? 's' : ''} from the left.`, 19, lo, hi, seen)
        if (used === k) { out.push(lo); snap(`The window holds all ${k} words: a match at ${lo}.`, 21, lo, hi, seen) }
        else if (!shrunk) snap(`Take "${w}" (offset ${off}). ${used} of ${k} words.`, 15, lo, hi, seen)
      }
    }
    out.sort((a, b) => a - b)
    push({ note: out.length ? `Matches start at ${out.join(', ')}.` : 'No matches.', line: 22, array: { values: chars }, aux: [{ kind: 'row', label: 'matches', values: [...out] }], vars: { result: JSON.stringify(out) } })
    return frames
  },
}
