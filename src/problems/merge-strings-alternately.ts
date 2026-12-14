import type { ArrayState, Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const mergeAlternately: Problem = {
  id: 1768,
  slug: 'merge-strings-alternately',
  title: 'Merge Strings Alternately',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Merge `word1` and `word2` by taking letters in alternating order, starting with `word1`. If one word is longer, its remaining letters go on the end.',
  intuition: 'Walk a single index `i` across both words at once. At each step take word1[i] if it exists, then word2[i] if it exists. Once the shorter word runs out, its check just fails and the longer word keeps contributing, so the leftover tail needs no special handling.',
  steps: ['Start with i = 0 and an empty list.', 'While i is inside either word, append word1[i] if i < len(word1), then word2[i] if i < len(word2).', 'Advance i. At the end, join the list into one string.'],
  time: 'O(m + n)',
  space: 'O(m + n) for the output',
  concepts: ['two-pointers'],
  pitfalls: ['Repeated `res += ch` copies the whole string each time in many languages. Collect pieces in a list (or a StringBuilder) and join once.'],
  code: `def mergeAlternately(word1, word2):
    res = []
    i = 0
    while i < len(word1) or i < len(word2):
        if i < len(word1):
            res.append(word1[i])
        if i < len(word2):
            res.append(word2[i])
        i += 1
    return ''.join(res)`,
  examples: [
    { label: 'Equal length', input: { word1: 'abc', word2: 'pqr' } },
    { label: 'word2 longer', input: { word1: 'ab', word2: 'pqrs' } },
  ],
  visualize(input) {
    const a = text(input, 'word1', 1, 10), b = text(input, 'word2', 1, 10)
    const { frames, push } = recorder()
    const res: string[] = []
    const word = (label: string, w: string, i: number, took: boolean): ArrayState => ({
      label, values: w.split(''),
      pointers: i < w.length ? { i } : {},
      tones: Object.fromEntries(w.split('').map((_, k) => [k, k < i || (k === i && took) ? 'muted' : k === i ? 'active' : 'compare'])) as ArrayState['tones'],
    })
    const snap = (note: string, line: number, i: number, tookA: boolean, tookB: boolean) =>
      push({ note, line, arrays: [word('word1', a, i, tookA), word('word2', b, i, tookB)], aux: [{ kind: 'row', label: 'res', values: [...res], hot: res.length - 1 }], vars: { i } })
    snap('Start with an empty result and i = 0.', 2, 0, false, false)
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (i < a.length) { res.push(a[i]); snap(`word1[${i}] = '${a[i]}' exists, so take it.`, 6, i, true, false) }
      else snap(`word1 has no index ${i}, so skip it.`, 5, i, false, false)
      if (i < b.length) { res.push(b[i]); snap(`word2[${i}] = '${b[i]}' exists, so take it.`, 8, i, true, true) }
      else snap(`word2 has no index ${i}, so skip it.`, 7, i, true, false)
    }
    push({ note: `Both words are used up. Join: "${res.join('')}".`, line: 10, aux: [{ kind: 'row', label: 'res', values: [...res] }], vars: { result: res.join('') } })
    return frames
  },
}
