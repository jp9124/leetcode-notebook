import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const sumNumbers: Problem = {
  id: 129,
  slug: 'sum-root-to-leaf-numbers',
  title: 'Sum Root to Leaf Numbers',
  difficulty: 'Medium',
  category: 'Binary Tree General',
  prompt: 'Each node holds a digit 0–9, and each root-to-leaf path spells a number (for example 1 → 2 → 3 is 123). Return the sum of all those numbers.',
  intuition: 'Carry the number built so far down the tree. Moving to a child appends its digit: num × 10 + val. At a leaf the number is complete, so return it. Internal nodes return the sum of their children\'s results.',
  steps: ['dfs(node, num): None contributes 0.', 'num = num × 10 + node.val.', 'A leaf returns num. Otherwise return dfs(left) + dfs(right).'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['binary-tree', 'dfs-recursion'],
  pitfalls: ['Only leaves complete a number. A node with one child isn\'t an endpoint.'],
  code: `def sumNumbers(root):
    def dfs(node, num):
        if not node:
            return 0
        num = num * 10 + node.val      # append this digit
        if not node.left and not node.right:
            return num
        return dfs(node.left, num) + dfs(node.right, num)
    return dfs(root, 0)`,
  examples: [
    { label: '12 + 13', input: { root: [1, 2, 3] } },
    { label: 'Three paths', input: { root: [4, 9, 0, 5, 1] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    if (Object.values(t.nodes).some((n) => typeof n.val !== 'number' || n.val < 0 || n.val > 9 || !Number.isInteger(n.val))) throw new Error('every node must be a digit 0–9')
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}, badges: Record<number, string> = {}
    const nums: number[] = []
    const dfs = (id: number | null, num: number): number => {
      if (id === null) return 0
      const n = t.nodes[id]
      num = num * 10 + (n.val as number)
      badges[id] = String(num)
      if (n.left === null && n.right === null) {
        tones[id] = 'found'; nums.push(num)
        push({ note: `Leaf ${n.val}: the path spells ${num}.`, line: 7, trees: [t.snap({ tones: { ...tones }, badges: { ...badges } })], aux: [{ kind: 'list', label: 'numbers', items: nums.map(String), hot: [nums.length - 1] }] })
        return num
      }
      tones[id] = 'compare'
      push({ note: `Append ${n.val}: ${num}.`, line: 5, trees: [t.snap({ tones: { ...tones, [id]: 'active' }, badges: { ...badges } })], aux: [{ kind: 'list', label: 'numbers', items: nums.map(String) }] })
      return dfs(n.left, num) + dfs(n.right, num)
    }
    const total = dfs(t.root, 0)
    push({ note: `${nums.join(' + ')} = ${total}.`, line: 9, trees: [t.snap({ tones, badges })], aux: [{ kind: 'list', label: 'numbers', items: nums.map(String) }], vars: { result: total } })
    return frames
  },
}
