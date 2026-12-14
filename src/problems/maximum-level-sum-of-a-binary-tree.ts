import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const maxLevelSum: Problem = {
  id: 1161,
  slug: 'maximum-level-sum-of-a-binary-tree',
  title: 'Maximum Level Sum of a Binary Tree',
  difficulty: 'Medium',
  category: 'Binary Tree - BFS',
  prompt: 'The root is on level 1, its children on level 2, and so on. Return the smallest level whose node values have the largest sum.',
  intuition: 'Level-order BFS visits one whole level at a time. Snapshot the queue length at the start of each round: that many nodes make up the current level. Sum them, and keep the level with the best sum. Only a strictly greater sum replaces the best, so ties keep the smaller level.',
  steps: ['Queue the root and start at level 0.', 'Each round: level += 1. Pop len(q) nodes, summing their values and queueing their children.', 'If the sum beats the best, record this level.'],
  time: 'O(n)',
  space: 'O(w), the widest level',
  concepts: ['bfs', 'deque', 'binary-tree'],
  pitfalls: ['Values can be negative, so start best_sum at −∞, not 0.', 'Use > rather than ≥, so the smallest level wins a tie.'],
  code: `from collections import deque

def maxLevelSum(root):
    best_sum, best_level, level = float('-inf'), 0, 0
    q = deque([root])
    while q:
        level += 1
        total = 0
        for _ in range(len(q)):
            node = q.popleft()
            total += node.val
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        if total > best_sum:           # strict: ties keep the smaller level
            best_sum, best_level = total, level
    return best_level`,
  examples: [
    { label: 'Level 2', input: { root: [1, 7, 0, 7, -8, null, null] } },
    { label: 'Negatives', input: { root: [989, null, 10250, 98693, -89388, null, null, null, -32127] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    let bestSum = -Infinity, bestLevel = 0, level = 0
    let q = [t.root!]
    const sums: number[] = []
    const done: Record<number, Tone> = {}
    while (q.length) {
      level++
      const total = q.reduce((s, id) => s + (t.nodes[id].val as number), 0)
      sums.push(total)
      const cur = Object.fromEntries(q.map((id) => [id, 'active'])) as Record<number, Tone>
      push({ note: `Level ${level} has ${q.length} node${q.length > 1 ? 's' : ''}, summing to ${total}.`, line: 11, trees: [t.snap({ tones: { ...done, ...cur } })], aux: [{ kind: 'row', label: 'level sums', values: [...sums], index: sums.map((_, i) => i + 1), hot: level - 1 }], vars: { level, total, best_level: bestLevel } })
      if (total > bestSum) {
        bestSum = total; bestLevel = level
        push({ note: `${total} beats the previous best, so level ${level} is the new answer.`, line: 15, trees: [t.snap({ tones: { ...done, ...Object.fromEntries(q.map((id) => [id, 'found'])) } })], aux: [{ kind: 'row', label: 'level sums', values: [...sums], index: sums.map((_, i) => i + 1), hot: level - 1 }], vars: { level, total, best_level: bestLevel } })
      }
      q.forEach((id) => (done[id] = 'muted'))
      q = q.flatMap((id) => [t.nodes[id].left, t.nodes[id].right].filter((c): c is number => c !== null))
    }
    push({ note: `Level ${bestLevel} has the largest sum (${bestSum}).`, line: 16, trees: [t.snap({})], aux: [{ kind: 'row', label: 'level sums', values: sums, index: sums.map((_, i) => i + 1), hot: bestLevel - 1 }], vars: { result: bestLevel } })
    return frames
  },
}
