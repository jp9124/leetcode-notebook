import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

const VAL: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }

export const romanToInt: Problem = {
  id: 13,
  slug: 'roman-to-integer',
  title: 'Roman to Integer',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Convert a Roman numeral to an integer.',
  intuition: 'Roman numerals are normally written from largest to smallest, and the values add up. The exception is the six subtractive pairs (IV, IX, XL, XC, CD, CM), where a smaller symbol comes before a larger one. So read left to right: if a symbol is smaller than the one after it, subtract it. Otherwise add it.',
  steps: ['Map each symbol to its value.', 'For each symbol: subtract it if the next symbol is larger, otherwise add it.', 'Return the total.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['hash-map'],
  pitfalls: ['Check that i + 1 is in bounds before looking at the next symbol.'],
  code: `def romanToInt(s):
    val = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    total = 0
    for i, ch in enumerate(s):
        if i + 1 < len(s) and val[ch] < val[s[i + 1]]:   # IV, IX, XL ...: subtract
            total -= val[ch]
        else:
            total += val[ch]
    return total`,
  examples: [
    { label: 'LVIII', input: { s: 'LVIII' } },
    { label: 'MCMXCIV', input: { s: 'MCMXCIV' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 15)
    if (!/^[IVXLCDM]+$/.test(s)) throw new Error('use only the symbols I V X L C D M')
    const { frames, push } = recorder()
    let total = 0
    const chars = s.split('')
    chars.forEach((ch, i) => {
      const sub = i + 1 < s.length && VAL[ch] < VAL[s[i + 1]]
      total += sub ? -VAL[ch] : VAL[ch]
      const tones: Record<number, Tone> = { [i]: sub ? 'bad' : 'found' }
      if (i + 1 < s.length) tones[i + 1] = 'compare'
      push({ note: sub ? `${ch} (${VAL[ch]}) comes before the larger ${s[i + 1]} (${VAL[s[i + 1]]}), so subtract it.` : `${ch} = ${VAL[ch]}: add it.`, line: sub ? 6 : 8, array: { values: chars, tones, pointers: { i } }, aux: [{ kind: 'row', label: 'values', values: chars.map((c, x) => (x > i ? '' : (x + 1 < s.length && VAL[c] < VAL[s[x + 1]] ? -VAL[c] : VAL[c]))) }], vars: { total } })
    })
    push({ note: `${s} = ${total}.`, line: 9, array: { values: chars }, vars: { result: total } })
    return frames
  },
}
