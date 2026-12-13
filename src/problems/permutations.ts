import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const permute: Problem = {
  id: 46,
  slug: 'permutations',
  title: 'Permutations',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Return all permutations of the distinct integers `nums`.',
  intuition: 'Fill the positions one at a time. For each position, try every number not used yet, recurse, then release it. A `used` array makes "not used yet" an O(1) check. The decision tree has n choices at the first level, n − 1 at the next, and so on: n! leaves.',
  steps: ['A full path → record it.', 'For each unused x: mark it used, append it, recurse, then pop it and unmark it.'],
  time: 'O(n · n!)',
  space: 'O(n)',
  concepts: ['backtracking', 'dfs-recursion'],
  pitfalls: ['Undo both changes, the path and the used flag, after recursing.'],
  code: `def permute(nums):
    res, path, used = [], [], [False] * len(nums)
    def bt():
        if len(path) == len(nums):
            res.append(path[:])
            return
        for i, x in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(x)
            bt()
            path.pop()
            used[i] = False
    bt()
    return res`,
  examples: [{ label: '[1,2,3]', input: { nums: [1, 2, 3] } }, { label: '[0,1]', input: { nums: [0, 1] } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 4)
    if (new Set(nums).size !== nums.length) throw new Error('nums must be distinct')
    const t = new DecisionTree('[]')
    const { frames, push } = recorder()
    const res: string[] = [], path: number[] = [], nodePath = [0], used = nums.map(() => false)
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number) => push({ note, line, tries: [t.snap('decision tree', treeTones(nodePath, done))], array: { label: 'nums (grey = used)', values: nums, tones: Object.fromEntries(used.map((u, i) => [i, u ? 'muted' : 'none']).filter(([, v]) => v !== 'none')) as Record<number, Tone> }, aux: [{ kind: 'list', label: 'res', items: res }] })
    const bt = () => {
      const here = nodePath[nodePath.length - 1]
      if (path.length === nums.length) { res.push(`[${path.join(',')}]`); done[here] = 'found'; snap(`Full: record [${path.join(', ')}].`, 5); return }
      nums.forEach((x, i) => {
        if (used[i]) return
        used[i] = true; path.push(x); nodePath.push(t.branch(here, String(x)))
        snap(`Place ${x} next.`, 11)
        bt()
        path.pop(); used[i] = false; nodePath.pop()
      })
    }
    snap('Fill the positions one at a time.', 15)
    bt()
    snap(`${res.length} permutations.`, 16)
    frames[frames.length - 1].vars = { result: res.length }
    return frames
  },
}
