import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const kidsWithCandies: Problem = {
  id: 1431,
  slug: 'kids-with-the-greatest-number-of-candies',
  title: 'Kids With the Greatest Number of Candies',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Kid i has `candies[i]` candies. For each kid, return whether giving them all `extraCandies` would give them at least as many as every other kid.',
  intuition: 'Giving the extra candies to one kid leaves everyone else unchanged, so "at least as many as everyone" just means "at least the current maximum". Find the maximum once, then compare each kid against it.',
  steps: ['most = max(candies).', 'For each kid, check candies[i] + extraCandies ≥ most.'],
  time: 'O(n)',
  space: 'O(n) for the output',
  concepts: ['min-max'],
  pitfalls: ['Recomputing the maximum inside the loop makes it O(n²). Compute it once, before the loop.'],
  code: `def kidsWithCandies(candies, extraCandies):
    most = max(candies)
    return [c + extraCandies >= most for c in candies]`,
  examples: [
    { label: 'Classic', input: { candies: [2, 3, 5, 1, 3], extraCandies: 3 } },
    { label: 'One small', input: { candies: [4, 2, 1, 1, 2], extraCandies: 1 } },
  ],
  visualize(input) {
    const c = numArray(input, 'candies', 1, 10), extra = integer(input, 'extraCandies', 0, 50)
    if (c.some((x) => x < 0)) throw new Error('candies must be non-negative')
    const { frames, push } = recorder()
    const most = Math.max(...c)
    const out: boolean[] = []
    const tones: Record<number, Tone> = {}
    c.forEach((x, i) => { if (x === most) tones[i] = 'compare' })
    push({ note: `most = max(candies) = ${most}. That's the target every kid has to reach.`, line: 2, array: { values: c, bars: true, tones: { ...tones } }, vars: { most } })
    c.forEach((x, i) => {
      const ok = x + extra >= most
      out.push(ok)
      tones[i] = ok ? 'found' : 'bad'
      push({ note: `Kid ${i}: ${x} + ${extra} = ${x + extra} ${ok ? '≥' : '<'} ${most}, so ${ok ? 'True' : 'False'}.`, line: 3, array: { values: c, bars: true, tones: { ...tones }, pointers: { i } }, aux: [{ kind: 'row', label: 'result', values: out.map((b) => (b ? 'T' : 'F')), hot: i }], vars: { most } })
    })
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
