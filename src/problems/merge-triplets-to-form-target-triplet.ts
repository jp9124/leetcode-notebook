import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const mergeTriplets: Problem = {
  id: 1899,
  slug: 'merge-triplets-to-form-target-triplet',
  title: 'Merge Triplets to Form Target Triplet',
  difficulty: 'Medium',
  category: 'Greedy',
  prompt: 'Merging two triplets takes their element-wise maximum. Can some sequence of merges produce `target` as one of the triplets?',
  intuition: 'Merging can only increase values. So a triplet with any value above the target can never be used. Merging every remaining "safe" triplet together never hurts, so the target is reachable exactly when, for each of the three positions, some safe triplet hits the target value there.',
  steps: ['Skip any triplet that exceeds the target anywhere.', 'For each safe triplet, record which positions equal the target.', 'True if all three positions are covered.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy', 'hash-set'],
  code: `def mergeTriplets(triplets, target):
    good = set()
    for t in triplets:
        if all(t[i] <= target[i] for i in range(3)):   # safe to merge
            for i in range(3):
                if t[i] == target[i]:
                    good.add(i)
    return len(good) == 3`,
  examples: [{ label: 'Yes', input: { triplets: [[2, 5, 3], [1, 8, 4], [1, 7, 5]], target: [2, 7, 5] } }, { label: 'No', input: { triplets: [[3, 4, 5], [4, 5, 6]], target: [3, 2, 5] } }],
  visualize(input) {
    const T = input?.triplets, tg = input?.target
    const ok3 = (x: unknown) => Array.isArray(x) && x.length === 3 && x.every((v) => Number.isInteger(v) && v >= 0 && v <= 99)
    if (!Array.isArray(T) || T.length < 1 || T.length > 6 || !T.every(ok3) || !ok3(tg)) throw new Error('"triplets" must be 1–6 triples and "target" one triple, with values 0..99')
    const good = new Set<number>()
    const { frames, push } = recorder()
    const tones: Record<string, Tone> = {}
    const snap = (note: string, line: number) => push({ note, line, grids: [{ label: 'triplets', cells: T, rowHead: T.map((_: unknown, i: number) => i), colHead: ['a', 'b', 'c'], tones: { ...tones } }], array: { label: 'target', values: tg, tones: Object.fromEntries([...good].map((i) => [i, 'found' as Tone])) }, aux: [{ kind: 'set', label: 'good positions', items: [...good].sort() }] })
    snap('Look for triplets that never exceed the target.', 2)
    ;(T as number[][]).forEach((t, r) => {
      const safe = t.every((v, i) => v <= tg[i])
      if (!safe) { t.forEach((v, i) => (tones[`${r},${i}`] = v > tg[i] ? 'bad' : 'muted')); snap(`[${t}] goes over the target, so merging it would ruin the result. Skip it.`, 4); return }
      const hit: number[] = []
      t.forEach((v, i) => { if (v === tg[i]) { good.add(i); hit.push(i); tones[`${r},${i}`] = 'found' } else tones[`${r},${i}`] = 'compare' })
      snap(`[${t}] is safe${hit.length ? ` and matches the target at position${hit.length > 1 ? 's' : ''} ${hit.join(', ')}` : ', but matches nothing'}.`, 7)
    })
    snap(good.size === 3 ? 'All three positions are covered.' : 'Some position can never be matched.', 8)
    frames[frames.length - 1].vars = { result: good.size === 3 ? 'True' : 'False' }
    return frames
  },
}
