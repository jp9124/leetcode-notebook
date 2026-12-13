import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const combinationSum2: Problem = {
  id: 40,
  slug: 'combination-sum-ii',
  title: 'Combination Sum II',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Given `candidates` (which may contain duplicates) and a `target`, return all unique combinations that sum to target. Each number may be used once.',
  intuition: 'This is Combination Sum with two changes. Recurse with i + 1, because each element is used at most once. And skip equal values at the same level, as in Subsets II, so the duplicates don\'t produce duplicate combinations. Sorting also allows a `break` as soon as a value exceeds what remains.',
  steps: ['Sort.', 'For i ≥ start: skip duplicates at this level; break if candidates[i] > remaining.', 'Choose it and recurse with (i + 1, remaining − c).'],
  time: 'O(2ⁿ · n)',
  space: 'O(n)',
  concepts: ['backtracking', 'sorting'],
  pitfalls: ['Compare the skip condition with start (i > start), not with 0.'],
  code: `def combinationSum2(candidates, target):
    candidates.sort()
    res, path = [], []
    def bt(start, remaining):
        if remaining == 0:
            res.append(path[:])
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue                  # skip duplicate choices at this depth
            if candidates[i] > remaining:
                break                     # sorted: nothing later fits either
            path.append(candidates[i])
            bt(i + 1, remaining - candidates[i])
            path.pop()
    bt(0, target)
    return res`,
  examples: [{ label: 'Classic', input: { candidates: [10, 1, 2, 7, 6, 1, 5], target: 8 } }, { label: 'Small', input: { candidates: [2, 5, 2, 1, 2], target: 5 } }],
  visualize(input) {
    const c = [...numArray(input, 'candidates', 1, 8)].sort((a, b) => a - b)
    if (c.some((x) => !Number.isInteger(x) || x < 1)) throw new Error('candidates must be positive integers')
    const target = integer(input, 'target', 1, 12)
    const t = new DecisionTree(String(target))
    const { frames, push } = recorder()
    const res: string[] = [], path: number[] = [], nodePath = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number, rem: number) => push({ note, line, vars: { remaining: rem }, tries: [t.snap('decision tree', treeTones(nodePath, done))], array: { label: 'sorted candidates', values: c }, aux: [{ kind: 'list', label: 'res', items: res }] })
    const bt = (start: number, rem: number) => {
      const here = nodePath[nodePath.length - 1]
      if (rem === 0) { res.push(`[${path.join(',')}]`); done[here] = 'found'; snap(`Sum reached: record [${path.join(', ')}].`, 6, rem); return }
      let any = false
      for (let i = start; i < c.length; i++) {
        if (i > start && c[i] === c[i - 1]) continue
        if (c[i] > rem) break
        any = true
        path.push(c[i]); nodePath.push(t.branch(here, String(c[i])))
        snap(`Use ${c[i]}. Remaining ${rem - c[i]}.`, 14, rem - c[i])
        bt(i + 1, rem - c[i])
        path.pop(); nodePath.pop()
      }
      if (!any) { done[here] = 'bad'; snap(`Nothing fits ${rem}: dead end.`, 12, rem) }
    }
    bt(0, target)
    snap(`${res.length} unique combination${res.length === 1 ? '' : 's'}.`, 17, 0)
    frames[frames.length - 1].vars = { result: `[${res.join(', ')}]` }
    return frames
  },
}
