import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const countBits: Problem = {
  id: 338,
  slug: 'counting-bits',
  title: 'Counting Bits',
  difficulty: 'Easy',
  category: 'Binary',
  prompt: 'Given `n`, return an array `ans` of length n + 1 where `ans[i]` is the number of 1 bits in i.',
  intuition: 'i >> 1 is i with its last bit chopped off, and it is smaller than i, so its count is already known. The count for i is that, plus 1 if the chopped-off bit was a 1 (i & 1). Each answer is a lookup plus one bit check: DP in O(n).',
  steps: [
    'ans[0] = 0.',
    'For i = 1..n: ans[i] = ans[i >> 1] + (i & 1).',
  ],
  time: 'O(n)',
  space: 'O(1) besides the output',
  concepts: ['bit-manipulation', 'dynamic-programming'],
  pitfalls: ['An equivalent recurrence: ans[i] = ans[i & (i − 1)] + 1 (remove the lowest set bit instead).'],
  code: `def countBits(n):
    ans = [0] * (n + 1)
    for i in range(1, n + 1):
        ans[i] = ans[i >> 1] + (i & 1)
    return ans`,
  examples: [{ label: 'n = 5', input: { n: 5 } }, { label: 'n = 12', input: { n: 12 } }],
  visualize(input) {
    const n = integer(input, 'n', 1, 15)
    const { frames, push } = recorder()
    const ans: (number | null)[] = Array(n + 1).fill(null)
    ans[0] = 0
    const b = (x: number) => x.toString(2).padStart(4, '0').split('').map(Number)
    push({ note: 'ans[0] = 0: zero has no 1 bits.', line: 2, aux: [{ kind: 'row', label: 'ans', values: ans, hot: 0 }] })
    for (let i = 1; i <= n; i++) {
      const h = i >> 1
      push({ note: `i = ${i} (${i.toString(2)}). Drop the last bit → ${h} (${h.toString(2)}), whose count we already know: ${ans[h]}.`, line: 4, arrays: [{ label: `i = ${i}`, values: b(i), tones: { 3: 'active' } }, { label: `i >> 1 = ${h}`, values: b(h), tones: {} }], aux: [{ kind: 'row', label: 'ans', values: ans, hot: h }] })
      ans[i] = ans[h]! + (i & 1)
      push({ note: `Last bit is ${i & 1}, so ans[${i}] = ${ans[h]} + ${i & 1} = ${ans[i]}.`, line: 4, arrays: [{ label: `i = ${i}`, values: b(i), tones: { 3: i & 1 ? 'found' : 'muted' } }], aux: [{ kind: 'row', label: 'ans', values: ans, hot: i }] })
    }
    push({ note: `Done: [${ans.join(', ')}].`, line: 5, aux: [{ kind: 'row', label: 'ans', values: ans }], vars: { result: `[${ans.join(', ')}]` } })
    return frames
  },
}
