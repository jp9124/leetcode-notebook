import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const subsets: Problem = {
  id: 78,
  slug: 'subsets',
  title: 'Subsets',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Given distinct integers `nums`, return every possible subset (the power set).',
  intuition: 'Each element is either in a subset or not: two choices per element, so 2ⁿ subsets in total. Recurse through the elements, branching on "include nums[i]" and "exclude nums[i]". Every path from the root to a leaf of that binary decision tree is one subset.',
  steps: ['bt(i): if i == n, record a copy of path.', 'Include: path.append(nums[i]), bt(i + 1).', 'Exclude: path.pop(), bt(i + 1).'],
  time: 'O(n · 2ⁿ)',
  space: 'O(n) recursion, not counting the output',
  concepts: ['backtracking', 'dfs-recursion'],
  pitfalls: ['Append a copy (path[:]). The same list object keeps changing afterwards.'],
  code: `def subsets(nums):
    res, path = [], []
    def bt(i):
        if i == len(nums):
            res.append(path[:])
            return
        path.append(nums[i])       # include nums[i]
        bt(i + 1)
        path.pop()                 # exclude nums[i]
        bt(i + 1)
    bt(0)
    return res`,
  examples: [{ label: '[1,2,3]', input: { nums: [1, 2, 3] } }, { label: '[0,5]', input: { nums: [0, 5] } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 4)
    const t = new DecisionTree('{}')
    const { frames, push } = recorder()
    const res: string[] = []
    const path: number[] = []
    const nodePath: number[] = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number) => push({ note, line, tries: [t.snap('decision tree (+x = include, ✗ = skip)', treeTones(nodePath, done))], aux: [{ kind: 'list', label: 'path', items: path.map(String) }, { kind: 'list', label: 'res', items: res }] })
    const bt = (i: number) => {
      if (i === nums.length) { res.push(`[${path.join(',')}]`); done[nodePath[nodePath.length - 1]] = 'found'; snap(`A leaf: record [${path.join(', ')}].`, 5); return }
      nodePath.push(t.branch(nodePath[nodePath.length - 1], `+${nums[i]}`)); path.push(nums[i])
      snap(`Include ${nums[i]}.`, 7); bt(i + 1); nodePath.pop()
      path.pop()
      nodePath.push(t.branch(nodePath[nodePath.length - 1], '✗'))
      snap(`Back up and exclude ${nums[i]} instead.`, 9); bt(i + 1); nodePath.pop()
    }
    snap('Decide, element by element, whether to include it.', 11)
    bt(0)
    snap(`${res.length} subsets.`, 12)
    frames[frames.length - 1].vars = { result: res.length }
    return frames
  },
}
