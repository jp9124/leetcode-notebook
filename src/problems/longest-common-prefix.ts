import type { ArrayState, Problem } from '../types'
import { recorder } from '../viz/helpers'

export const longestCommonPrefix: Problem = {
  id: 14,
  slug: 'longest-common-prefix',
  title: 'Longest Common Prefix',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Return the longest common prefix of an array of strings, or "" if there isn\'t one.',
  intuition: 'This is a vertical scan. Line the strings up and check column by column. Column i is part of the prefix only if every string has a character there and they all match the first string\'s. The first column that fails ends the prefix.',
  steps: ['For each position i in the first string:', 'Check every other string: if it\'s too short or has a different character at i, return first[:i].', 'If no column failed, the whole first string is the prefix.'],
  time: 'O(total characters)',
  space: 'O(1) besides the answer',
  concepts: ['enumerate'],
  pitfalls: ['A shorter string ends the prefix. Check the length before indexing.', 'Sorting and comparing only the first and last strings also works, in O(n log n · L).'],
  code: `def longestCommonPrefix(strs):
    first = strs[0]
    for i, ch in enumerate(first):
        for s in strs[1:]:
            if i == len(s) or s[i] != ch:   # mismatch or a word ran out
                return first[:i]
    return first`,
  examples: [
    { label: 'fl', input: { strs: ['flower', 'flow', 'flight'] } },
    { label: 'None', input: { strs: ['dog', 'racecar', 'car'] } },
    { label: 'Whole word', input: { strs: ['inter', 'internet', 'interval'] } },
  ],
  visualize(input) {
    const strs = input?.strs
    if (!Array.isArray(strs) || strs.length < 1 || strs.length > 6 || !strs.every((x) => typeof x === 'string' && x.length <= 12)) throw new Error('"strs" must be 1–6 strings of up to 12 characters')
    const { frames, push } = recorder()
    const arrs = (i: number, bad = -1): ArrayState[] => strs.map((s: string, k: number) => ({ label: `strs[${k}]`, values: s.split(''), tones: { ...Object.fromEntries([...Array(Math.min(i, s.length)).keys()].map((x) => [x, 'found'])), ...(i < s.length ? { [i]: k === bad ? 'bad' : 'active' } : {}) } }))
    const first: string = strs[0]
    for (let i = 0; i < first.length; i++) {
      for (let k = 1; k < strs.length; k++) {
        const s: string = strs[k]
        if (i === s.length || s[i] !== first[i]) {
          push({ note: i === s.length ? `"${s}" ends at column ${i}. The prefix stops here.` : `Column ${i}: '${s[i]}' ≠ '${first[i]}'. The prefix stops here.`, line: 6, arrays: arrs(i, k), vars: { result: first.slice(0, i) } })
          return frames
        }
      }
      push({ note: `Column ${i}: every string has '${first[i]}'.`, line: 4, arrays: arrs(i) })
    }
    push({ note: `The whole first string, "${first}", is the prefix.`, line: 7, arrays: arrs(first.length), vars: { result: first } })
    return frames
  },
}
