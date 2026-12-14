import type { ArrayState, Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const addBinary: Problem = {
  id: 67,
  slug: 'add-binary',
  title: 'Add Binary',
  difficulty: 'Easy',
  category: 'Bit Manipulation',
  prompt: 'Given two binary strings, return their sum as a binary string.',
  intuition: 'This is grade-school addition in base 2. Walk both strings from the right, adding the two bits and the carry. The column\'s bit is total % 2 and the carry is total // 2. Keep going until both strings and the carry are used up, then reverse the collected bits.',
  steps: ['i, j at the last characters. carry = 0.', 'While i ≥ 0, j ≥ 0 or carry: total = carry plus any available bits. Output total % 2, and carry = total // 2.', 'Reverse the output.'],
  time: 'O(max(m, n))',
  space: 'O(max(m, n))',
  concepts: ['bit-manipulation'],
  pitfalls: ['Don\'t forget the final carry: "1" + "1" = "10".', 'Converting with int(a, 2) works in Python, but in other languages it overflows for long inputs.'],
  code: `def addBinary(a, b):
    i, j, carry = len(a) - 1, len(b) - 1, 0
    out = []
    while i >= 0 or j >= 0 or carry:
        total = carry
        if i >= 0:
            total += int(a[i]); i -= 1
        if j >= 0:
            total += int(b[j]); j -= 1
        out.append(str(total % 2))     # this column's bit
        carry = total // 2
    return ''.join(reversed(out))`,
  examples: [
    { label: '11 + 1', input: { a: '11', b: '1' } },
    { label: '1010 + 1011', input: { a: '1010', b: '1011' } },
  ],
  visualize(input) {
    const a = text(input, 'a', 1, 14), b = text(input, 'b', 1, 14)
    if (!/^[01]+$/.test(a + b)) throw new Error('a and b must be binary strings')
    const W = Math.max(a.length, b.length) + 1
    const pad = (x: string) => x.padStart(W, ' ').split('').map((c) => (c === ' ' ? '' : c))
    const { frames, push } = recorder()
    let i = a.length - 1, j = b.length - 1, carry = 0
    const out: string[] = []
    const arrs = (col: number): ArrayState[] => {
      const t = col >= 0 ? { [col]: 'active' as const } : {}
      return [{ label: 'a', values: pad(a), tones: t }, { label: 'b', values: pad(b), tones: t }, { label: 'sum', values: pad([...out].reverse().join('')), tones: col >= 0 ? { [col]: 'found' } : {} }]
    }
    let col = W - 1
    while (i >= 0 || j >= 0 || carry) {
      let total = carry
      const parts = [String(carry)]
      if (i >= 0) { total += +a[i]; parts.push(a[i]); i-- }
      if (j >= 0) { total += +b[j]; parts.push(b[j]); j-- }
      out.push(String(total % 2)); carry = total >> 1
      push({ note: `${parts.join(' + ')} = ${total}: write ${total % 2}, carry ${carry}.`, line: 10, arrays: arrs(col), vars: { carry } })
      col--
    }
    const res = [...out].reverse().join('')
    push({ note: `Sum: ${res}.`, line: 12, arrays: arrs(-1), vars: { result: res } })
    return frames
  },
}
