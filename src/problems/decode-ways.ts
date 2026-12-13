import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const numDecodings: Problem = {
  id: 91,
  slug: 'decode-ways',
  title: 'Decode Ways',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'Letters are encoded as numbers: A → 1, …, Z → 26. Given a digit string `s`, return the number of ways to decode it.',
  intuition: 'The last letter of a decoding uses either one digit or two. dp[i] = the number of ways to decode the first i digits. If s[i−1] is 1–9, it can be a letter by itself, which adds dp[i−1]. If s[i−2:i] is 10–26, it can be a letter too, which adds dp[i−2]. It is Climbing Stairs with rules about which steps are allowed.',
  steps: [
    'dp[0] = 1 (empty string).',
    'Single digit: if s[i−1] ≠ "0", dp[i] += dp[i−1].',
    'Two digits: if "10" ≤ s[i−2:i] ≤ "26", dp[i] += dp[i−2].',
    'Answer: dp[n].',
  ],
  time: 'O(n)',
  space: 'O(n), reducible to O(1) with two variables',
  concepts: ['dynamic-programming'],
  pitfalls: ['"0" can\'t stand alone, and "06" isn\'t a valid pair. Zeros are where most bugs come from.', 'Comparing two-character strings works here because both have exactly 2 characters.'],
  code: `def numDecodings(s):
    dp = [0] * (len(s) + 1)
    dp[0] = 1
    for i in range(1, len(s) + 1):
        if s[i - 1] != '0':
            dp[i] += dp[i - 1]
        if i >= 2 and '10' <= s[i - 2:i] <= '26':
            dp[i] += dp[i - 2]
    return dp[len(s)]`,
  examples: [
    { label: '"226"', input: { s: '226' } },
    { label: 'With zeros', input: { s: '2101' } },
    { label: 'Longer', input: { s: '11106' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 12)
    if (!/^\d+$/.test(s)) throw new Error('s must contain digits only')
    const { frames, push } = recorder()
    const chars = s.split('')
    const dp: number[] = Array(s.length + 1).fill(0)
    dp[0] = 1
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'dp[i] = ways to decode s[:i]', values: dp, hot })
    push({ note: 'dp[0] = 1: the empty prefix decodes one way.', line: 3, array: { values: chars }, aux: [row(0)] })
    for (let i = 1; i <= s.length; i++) {
      const one = s[i - 1]
      if (one !== '0') {
        dp[i] += dp[i - 1]
        push({ note: `'${one}' → ${String.fromCharCode(64 + +one)}. Add dp[${i - 1}] = ${dp[i - 1]}.`, line: 6, array: { values: chars, tones: { [i - 1]: 'active' } }, aux: [row(i)] })
      } else push({ note: `'0' can't be decoded on its own.`, line: 5, array: { values: chars, tones: { [i - 1]: 'bad' } }, aux: [row(i)] })
      if (i >= 2) {
        const two = s.slice(i - 2, i)
        const ok = two >= '10' && two <= '26'
        const tones: Record<number, Tone> = { [i - 2]: ok ? 'found' : 'muted', [i - 1]: ok ? 'found' : 'muted' }
        if (ok) { dp[i] += dp[i - 2]; push({ note: `'${two}' → ${String.fromCharCode(64 + +two)}. Add dp[${i - 2}] = ${dp[i - 2]}. dp[${i}] = ${dp[i]}.`, line: 8, array: { values: chars, tones }, aux: [row(i)] }) }
        else push({ note: `'${two}' isn't 10–26, so it can't be a pair. dp[${i}] = ${dp[i]}.`, line: 7, array: { values: chars, tones }, aux: [row(i)] })
      }
    }
    push({ note: `${dp[s.length]} way${dp[s.length] === 1 ? '' : 's'} to decode "${s}".`, line: 9, array: { values: chars }, aux: [row(s.length)], vars: { result: dp[s.length] } })
    return frames
  },
}
