import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const isHappy: Problem = {
  id: 202,
  slug: 'happy-number',
  title: 'Happy Number',
  difficulty: 'Easy',
  category: 'Math & Geometry',
  prompt: 'Repeatedly replace n with the sum of the squares of its digits. n is happy if this eventually reaches 1. Otherwise it loops forever.',
  intuition: 'The sequence quickly drops below a few hundred and can\'t escape that range, so it must either reach 1 or repeat a value. A repeat means a cycle that will never contain 1. Keep a set of the values seen so far. Floyd\'s fast/slow pointers would also work in O(1) space.',
  steps: ['While n ≠ 1 and n hasn\'t been seen: record it and step.', 'Return n == 1.'],
  time: 'O(log n) per step, with a bounded number of steps',
  space: 'O(number of steps)',
  concepts: ['hash-set', 'fast-slow'],
  code: `def isHappy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1`,
  examples: [{ label: '19 (happy)', input: { n: 19 } }, { label: '2 (loops)', input: { n: 2 } }, { label: '7', input: { n: 7 } }],
  visualize(input) {
    let n = integer(input, 'n', 1, 2 ** 31 - 1)
    const seen: number[] = []
    const { frames, push } = recorder()
    const snap = (note: string, line: number, hot?: number) => push({ note, line, aux: [{ kind: 'list', label: 'sequence seen', items: seen.map(String), hot: hot !== undefined ? [hot] : [] }], vars: { n } })
    snap(`Start at ${n}.`, 2)
    while (n !== 1 && !seen.includes(n)) {
      seen.push(n)
      const ds = String(n).split('').map(Number)
      const next = ds.reduce((a, d) => a + d * d, 0)
      const was = n
      n = next
      snap(`${was} → ${ds.map((d) => `${d}²`).join(' + ')} = ${next}.`, 5)
    }
    snap(n === 1 ? 'Reached 1: happy!' : `${n} has appeared before, so this is a cycle without 1.`, 6, n === 1 ? undefined : seen.indexOf(n))
    frames[frames.length - 1].vars = { result: n === 1 ? 'True' : 'False' }
    return frames
  },
}
