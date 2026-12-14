import type { Problem } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const largestAltitude: Problem = {
  id: 1732,
  slug: 'find-the-highest-altitude',
  title: 'Find the Highest Altitude',
  difficulty: 'Easy',
  category: 'Prefix Sum',
  prompt: 'A biker starts at altitude 0, and `gain[i]` is the change in altitude between points i and i + 1. Return the highest altitude reached.',
  intuition: 'The altitude at each point is a running (prefix) sum of the gains. Walk the gains, keep the running sum, and remember its maximum. Start the maximum at 0, because the starting point counts too.',
  steps: ['alt = best = 0.', 'For each gain: alt += gain, best = max(best, alt).', 'Return best.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['prefix-suffix'],
  pitfalls: ['If every gain is negative, the answer is 0, the starting altitude.'],
  code: `def largestAltitude(gain):
    alt = best = 0
    for g in gain:
        alt += g
        best = max(best, alt)
    return best`,
  examples: [
    { label: 'Up and down', input: { gain: [-5, 1, 5, 0, -7] } },
    { label: 'Mostly down', input: { gain: [-4, -3, -2, -1, 4, 3, 2] } },
  ],
  visualize(input) {
    const g = numArray(input, 'gain', 1, 12)
    const { frames, push } = recorder()
    const alts: number[] = [0]
    let alt = 0, best = 0
    push({ note: 'The ride starts at altitude 0.', line: 2, array: { label: 'gain', values: g }, aux: [{ kind: 'row', label: 'altitude', values: [...alts], hot: 0 }], vars: { alt, best } })
    g.forEach((x, i) => {
      alt += x; alts.push(alt)
      const nb = alt > best
      if (nb) best = alt
      push({ note: `${x >= 0 ? '+' : ''}${x} brings the altitude to ${alt}${nb ? ', a new high' : ''}.`, line: nb ? 5 : 4, array: { label: 'gain', values: g, pointers: { i }, tones: { [i]: 'active' } }, aux: [{ kind: 'row', label: 'altitude', values: [...alts], hot: alts.length - 1 }], vars: { alt, best } })
    })
    push({ note: `The highest altitude is ${best}.`, line: 6, array: { label: 'gain', values: g }, aux: [{ kind: 'row', label: 'altitude', values: [...alts], hot: alts.indexOf(best) }], vars: { result: best } })
    return frames
  },
}
