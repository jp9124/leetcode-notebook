import type { Problem } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const averageOfLevels: Problem = {
  id: 637,
  slug: 'average-of-levels-in-binary-tree',
  title: 'Average of Levels in Binary Tree',
  difficulty: 'Easy',
  category: 'Binary Tree BFS',
  prompt: 'Return the average value of the nodes on each level of a binary tree.',
  intuition: 'Process the tree one level at a time. Hold the current level as a list, average its values, then build the next level from its children. Each level\'s nodes are handled together, which is all an average needs.',
  steps: ['level = [root].', 'Append sum(values) / len(level).', 'level = all children of this level, in order. Repeat until empty.'],
  time: 'O(n)',
  space: 'O(width)',
  concepts: ['bfs', 'binary-tree'],
  pitfalls: ['Sums can exceed 32-bit range (values up to 2³¹ × width). Use 64-bit or floating-point sums in C++ and Java.'],
  code: `def averageOfLevels(root):
    out, level = [], [root]
    while level:
        out.append(sum(n.val for n in level) / len(level))
        level = [c for n in level for c in (n.left, n.right) if c]
    return out`,
  examples: [
    { label: 'Classic', input: { root: [3, 9, 20, null, null, 15, 7] } },
    { label: 'Deeper', input: { root: [3, 9, 20, 15, 7] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    const out: number[] = []
    let level = [t.root!]
    while (level.length) {
      const vals = level.map((id) => t.nodes[id].val as number)
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length
      out.push(avg)
      push({ note: `Level ${out.length}: (${vals.join(' + ')}) / ${vals.length} = ${+avg.toFixed(5)}.`, line: 4, trees: [t.snap({ tones: Object.fromEntries(level.map((id) => [id, 'active'])) })], aux: [{ kind: 'row', label: 'averages', values: out.map((x) => +x.toFixed(5)), hot: out.length - 1 }] })
      level = level.flatMap((id) => [t.nodes[id].left, t.nodes[id].right].filter((c): c is number => c !== null))
    }
    push({ note: 'Every level is averaged.', line: 6, trees: [t.snap({})], aux: [{ kind: 'row', label: 'averages', values: out.map((x) => +x.toFixed(5)) }], vars: { result: JSON.stringify(out) } })
    return frames
  },
}
