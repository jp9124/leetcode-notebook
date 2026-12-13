import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

const grid = (x: number) => Array.from({ length: 4 }, (_, r) => Array.from({ length: 8 }, (_, c) => (x >>> (31 - (r * 8 + c))) & 1))
const pos = (bit: number): [number, number] => { const k = 31 - bit; return [Math.floor(k / 8), k % 8] }

export const reverseBits: Problem = {
  id: 190,
  slug: 'reverse-bits',
  title: 'Reverse Bits',
  difficulty: 'Easy',
  category: 'Binary',
  prompt: 'Reverse the bits of a 32-bit unsigned integer `n`: bit 0 becomes bit 31, bit 1 becomes bit 30, and so on.',
  intuition: 'Read n\'s bits from the lowest up, and write each one into the mirrored position of the result. Bit i lands at 31 − i. Reading a bit is (n >> i) & 1; writing it is res |= bit << (31 − i).',
  steps: [
    'res = 0.',
    'For i in 0..31: bit = (n >> i) & 1.',
    'Place it at the mirrored position: res |= bit << (31 − i).',
  ],
  time: 'O(32) = O(1)',
  space: 'O(1)',
  concepts: ['bit-manipulation'],
  pitfalls: ['Always loop all 32 times. Stopping when n hits 0 would leave the high bits of res unset in the wrong places.'],
  code: `def reverseBits(n):
    res = 0
    for i in range(32):
        bit = (n >> i) & 1
        res |= bit << (31 - i)
    return res`,
  examples: [{ label: 'n = 43261596', input: { n: 43261596 } }, { label: 'n = 1', input: { n: 1 } }],
  visualize(input) {
    const n = integer(input, 'n', 0, 4294967295)
    const { frames, push } = recorder()
    let res = 0
    const g = (x: number, label: string, tones: Record<string, Tone> = {}) => ({ label, cells: grid(x), tones, colHead: [7, 6, 5, 4, 3, 2, 1, 0].map((b) => `${b}`), rowHead: ['31–24', '23–16', '15–8', '7–0'] })
    push({ note: 'Bits are laid out 8 per row, highest bit first.', line: 2, grids: [g(n, `n = ${n}`), g(0, 'res = 0')], vars: { res } })
    for (let i = 0; i < 32; i++) {
      const bit = (n >>> i) & 1
      res = (res | (bit << (31 - i))) >>> 0
      const [r1, c1] = pos(i), [r2, c2] = pos(31 - i)
      push({
        note: `Bit ${i} of n is ${bit}, so it goes to bit ${31 - i} of res.`, line: 5,
        grids: [g(n, `n = ${n}`, { [`${r1},${c1}`]: 'active' }), g(res, `res = ${res}`, { [`${r2},${c2}`]: bit ? 'found' : 'compare' })],
        vars: { i, bit, res },
      })
    }
    push({ note: `Reversed: ${res}.`, line: 6, grids: [g(n, `n = ${n}`), g(res, `res = ${res}`)], vars: { result: res } })
    return frames
  },
}
