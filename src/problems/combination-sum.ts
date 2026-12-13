import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const combinationSum: Problem = {
  id: 39,
  slug: 'combination-sum',
  title: 'Combination Sum',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Given distinct `candidates` and a `target`, return every unique combination that sums to target. Each number may be used any number of times.',
  intuition: 'Grow combinations in non-decreasing index order: after choosing candidates[i], the next choice may be i again (reuse allowed) or anything later, but never an earlier index. That stops [2,3] and [3,2] from both appearing. Prune any candidate bigger than what remains.',
  steps: ['bt(start, remaining). remaining == 0 → record.', 'For i from start: skip c > remaining.', 'Choose c, recurse with (i, remaining − c), then un-choose.'],
  time: 'O(n^(T/m)) in the worst case (T = target, m = the smallest candidate)',
  space: 'O(T/m) recursion depth',
  concepts: ['backtracking', 'dfs-recursion'],
  pitfalls: ['Recurse with i, not i + 1. Reuse is allowed here (unlike Combination Sum II).', 'Sorting first lets you `break` instead of `continue`.'],
  code: `def combinationSum(candidates, target):
    res, path = [], []
    def bt(start, remaining):
        if remaining == 0:
            res.append(path[:])
            return
        for i in range(start, len(candidates)):
            c = candidates[i]
            if c > remaining:
                continue
            path.append(c)
            bt(i, remaining - c)        # i, not i + 1: c may be reused
            path.pop()
    bt(0, target)
    return res`,
  examples: [{ label: 'Classic', input: { candidates: [2, 3, 6, 7], target: 7 } }, { label: 'Several', input: { candidates: [2, 3, 5], target: 8 } }],
  visualize(input) {
    const cand = numArray(input, 'candidates', 1, 5)
    if (cand.some((c) => !Number.isInteger(c) || c < 1) || new Set(cand).size !== cand.length) throw new Error('candidates must be distinct positive integers')
    const target = integer(input, 'target', 1, 12)
    const t = new DecisionTree(String(target))
    const { frames, push } = recorder()
    const res: string[] = [], path: number[] = [], nodePath = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number, rem: number) => push({ note, line, vars: { remaining: rem }, tries: [t.snap('decision tree (each node = the number added)', treeTones(nodePath, done))], aux: [{ kind: 'list', label: 'path', items: path.map(String) }, { kind: 'list', label: 'res', items: res }] })
    const bt = (start: number, rem: number) => {
      const here = nodePath[nodePath.length - 1]
      if (rem === 0) { res.push(`[${path.join(',')}]`); done[here] = 'found'; snap(`Remaining 0: record [${path.join(', ')}].`, 5, rem); return }
      let any = false
      for (let i = start; i < cand.length; i++) {
        const c = cand[i]
        if (c > rem) continue
        any = true
        nodePath.push(t.branch(here, String(c))); path.push(c)
        snap(`Add ${c}. Remaining ${rem - c}.`, 12, rem - c)
        bt(i, rem - c)
        nodePath.pop(); path.pop()
      }
      if (!any) { done[here] = 'bad'; snap(`Nothing fits in the remaining ${rem}: dead end.`, 10, rem) }
    }
    snap(`Find combinations that sum to ${target}.`, 14, target)
    bt(0, target)
    snap(`${res.length} combination${res.length === 1 ? '' : 's'}.`, 15, 0)
    frames[frames.length - 1].vars = { result: `[${res.join(', ')}]` }
    return frames
  },
}
