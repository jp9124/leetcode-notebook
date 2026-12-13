import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const subsetsWithDup: Problem = {
  id: 90,
  slug: 'subsets-ii',
  title: 'Subsets II',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: '`nums` may contain duplicates. Return all subsets with no duplicate subsets.',
  intuition: 'Sort, so equal values sit next to each other. Build subsets by choosing the next element from `start` onward. Every node of this tree is a subset. At any one level, choosing the second copy of a value gives exactly the same subtrees as choosing the first, so skip nums[i] when it equals nums[i−1] (for i > start).',
  steps: ['Sort nums.', 'bt(start): record path (every node is a subset).', 'For i ≥ start: skip if i > start and nums[i] == nums[i−1]; otherwise choose, recurse with i + 1, un-choose.'],
  time: 'O(n · 2ⁿ)',
  space: 'O(n)',
  concepts: ['backtracking', 'sorting'],
  pitfalls: ['The condition is i > start, not i > 0. Using the same value deeper in the path (e.g. [2, 2]) is fine.'],
  code: `def subsetsWithDup(nums):
    nums.sort()
    res, path = [], []
    def bt(start):
        res.append(path[:])               # every node is a subset
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue                  # same value at this depth: skip
            path.append(nums[i])
            bt(i + 1)
            path.pop()
    bt(0)
    return res`,
  examples: [{ label: '[1,2,2]', input: { nums: [1, 2, 2] } }, { label: '[4,4,4,1]', input: { nums: [4, 4, 4, 1] } }],
  visualize(input) {
    const nums = [...numArray(input, 'nums', 1, 5)].sort((a, b) => a - b)
    const t = new DecisionTree('{}')
    const { frames, push } = recorder()
    const res: string[] = [], path: number[] = [], nodePath = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number) => push({ note, line, tries: [t.snap('every node is a subset', treeTones(nodePath, done))], array: { label: 'sorted nums', values: nums }, aux: [{ kind: 'list', label: 'res', items: res }] })
    const bt = (start: number) => {
      const here = nodePath[nodePath.length - 1]
      res.push(`[${path.join(',')}]`); done[here] = 'found'
      snap(`Record [${path.join(', ')}].`, 5)
      for (let i = start; i < nums.length; i++) {
        if (i > start && nums[i] === nums[i - 1]) { snap(`Skip the second ${nums[i]} at this level: it would repeat the subsets we just made.`, 8); continue }
        path.push(nums[i]); nodePath.push(t.branch(here, String(nums[i])))
        bt(i + 1)
        path.pop(); nodePath.pop()
      }
    }
    bt(0)
    snap(`${res.length} unique subsets.`, 13)
    frames[frames.length - 1].vars = { result: res.length }
    return frames
  },
}
