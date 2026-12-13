import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const multiply: Problem = {
  id: 43,
  slug: 'multiply-strings',
  title: 'Multiply Strings',
  difficulty: 'Medium',
  category: 'Math & Geometry',
  prompt: 'Multiply two non-negative integers given as strings, without converting them to integers directly.',
  intuition: 'This is grade-school long multiplication with all the partial products added into one array. Digit i of num1 times digit j of num2 lands in position i + j + 1 of a result of length m + n, and its carry goes to i + j. Process from the right, so each position is settled before its carry moves left.',
  steps: ['res = [0] · (m + n).', 'For i, j from the right: p = d1·d2 + res[i+j+1].', 'res[i+j+1] = p % 10 and res[i+j] += p // 10.', 'Strip leading zeros (but keep "0").'],
  time: 'O(m·n)',
  space: 'O(m + n)',
  concepts: ['enumerate'],
  pitfalls: ['A product of m-digit and n-digit numbers has at most m + n digits.', '"0" × anything must return "0", not "".'],
  code: `def multiply(num1, num2):
    m, n = len(num1), len(num2)
    res = [0] * (m + n)
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            p = int(num1[i]) * int(num2[j]) + res[i + j + 1]
            res[i + j + 1] = p % 10
            res[i + j] += p // 10
    s = ''.join(map(str, res)).lstrip('0')
    return s or '0'`,
  examples: [{ label: '123 × 456', input: { num1: '123', num2: '456' } }, { label: '99 × 99', input: { num1: '99', num2: '99' } }, { label: 'Zero', input: { num1: '0', num2: '52' } }],
  visualize(input) {
    const a = input?.num1, b = input?.num2
    const ok = (s: unknown) => typeof s === 'string' && /^(0|[1-9]\d{0,4})$/.test(s)
    if (!ok(a) || !ok(b)) throw new Error('num1 and num2 must be 1–5 digit numbers without leading zeros')
    const m = a.length, n = b.length
    const res = Array(m + n).fill(0)
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i?: number, j?: number) => push({ note, line, arrays: [{ label: 'num1', values: a.split(''), tones: i !== undefined ? { [i]: 'active' as Tone } : {} }, { label: 'num2', values: b.split(''), tones: j !== undefined ? { [j]: 'active' as Tone } : {} }, { label: 'res', values: [...res], tones: i !== undefined && j !== undefined ? { [i + j + 1]: 'found' as Tone, [i + j]: 'compare' as Tone } : {} }] })
    snap(`The product has at most ${m} + ${n} = ${m + n} digits.`, 3)
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
      const p = +a[i] * +b[j] + res[i + j + 1]
      res[i + j + 1] = p % 10
      res[i + j] += Math.floor(p / 10)
      snap(`${a[i]}×${b[j]} + ${p - +a[i] * +b[j]} = ${p}: write ${p % 10} at ${i + j + 1} and carry ${Math.floor(p / 10)} to ${i + j}.`, 8, i, j)
    }
    const s = res.join('').replace(/^0+/, '') || '0'
    snap(`Strip leading zeros: "${s}".`, 10)
    frames[frames.length - 1].vars = { result: `"${s}"` }
    return frames
  },
}
