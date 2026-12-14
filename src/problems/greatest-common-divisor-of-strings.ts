import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const gcdOfStrings: Problem = {
  id: 1071,
  slug: 'greatest-common-divisor-of-strings',
  title: 'Greatest Common Divisor of Strings',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'A string `t` divides `s` if `s` is `t` repeated one or more times. Return the longest string that divides both `str1` and `str2`, or "" if there is none.',
  intuition: 'If both strings are made of the same repeating block, gluing them in either order gives the same result: `str1 + str2 == str2 + str1`. If that check fails, no common divisor exists. If it passes, the longest block has length gcd(len(str1), len(str2)), so the answer is that prefix.',
  steps: ['If str1 + str2 != str2 + str1, return "".', 'Otherwise, compute g = gcd(len(str1), len(str2)).', 'Return str1[:g].'],
  time: 'O(m + n)',
  space: 'O(m + n) for the concatenations',
  concepts: ['enumerate'],
  pitfalls: ['Checking that the shorter string is a prefix of the longer one is not enough: "ABAB" and "AB" pass it, but so do "ABAB" and "ABA", which have no common divisor.'],
  code: `from math import gcd

def gcdOfStrings(str1, str2):
    if str1 + str2 != str2 + str1:
        return ''
    return str1[:gcd(len(str1), len(str2))]`,
  examples: [
    { label: 'Divides', input: { str1: 'ABCABC', str2: 'ABC' } },
    { label: 'Shorter block', input: { str1: 'ABABAB', str2: 'ABAB' } },
    { label: 'None', input: { str1: 'LEET', str2: 'CODE' } },
  ],
  visualize(input) {
    const a = text(input, 'str1', 1, 9), b = text(input, 'str2', 1, 9)
    const { frames, push } = recorder()
    const ab = (a + b).split(''), ba = (b + a).split('')
    const tone = (self: string[], other: string[]) => Object.fromEntries(self.map((c, i) => [i, c === other[i] ? 'found' : 'bad'])) as Record<number, Tone>
    const both = [{ label: 'str1 + str2', values: ab, tones: tone(ab, ba) }, { label: 'str2 + str1', values: ba, tones: tone(ba, ab) }]
    push({ note: 'Glue the strings in both orders. If both are repeats of one block, the two results are identical.', line: 4, arrays: both })
    const diff = ab.findIndex((c, i) => c !== ba[i])
    if (diff !== -1) {
      push({ note: `They differ at position ${diff} ('${ab[diff]}' vs '${ba[diff]}'), so no string divides both. Return "".`, line: 5, arrays: both, vars: { result: '' } })
      return frames
    }
    let x = a.length, y = b.length
    while (y) {
      push({ note: `Euclid: gcd(${x}, ${y}) = gcd(${y}, ${x} mod ${y} = ${x % y}).`, line: 6, arrays: both, vars: { x, y } });
      [x, y] = [y, x % y]
    }
    const g = x
    push({
      note: `gcd(${a.length}, ${b.length}) = ${g}, so the answer is the first ${g} characters of str1: "${a.slice(0, g)}".`, line: 6,
      arrays: [{ label: 'str1', values: a.split(''), window: [0, g - 1], tones: Object.fromEntries(a.split('').map((_, i) => [i, i < g ? 'found' : 'muted'])) as Record<number, Tone> }],
      vars: { result: a.slice(0, g) },
    })
    return frames
  },
}
