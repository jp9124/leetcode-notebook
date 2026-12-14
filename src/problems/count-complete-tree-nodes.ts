import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const countNodes: Problem = {
  id: 222,
  slug: 'count-complete-tree-nodes',
  title: 'Count Complete Tree Nodes',
  difficulty: 'Easy',
  category: 'Binary Tree General',
  prompt: 'Count the nodes of a complete binary tree (every level full except possibly the last, which is filled from the left) in less than O(n) time.',
  intuition: 'Measure the height down the leftmost edge and down the rightmost edge. If they are equal, the subtree is perfect and has 2^h − 1 nodes, so no further visiting is needed. If not, recurse into both children. In a complete tree at least one of the two children is always perfect, so only one recursion goes deeper per level.',
  steps: ['Walk the left edge and the right edge to get heights lh and rh.', 'If lh == rh, return 2^lh − 1.', 'Otherwise return 1 + count(left) + count(right).'],
  time: 'O(log² n)',
  space: 'O(log n)',
  concepts: ['binary-tree', 'binary-search'],
  pitfalls: ['Counting every node is O(n). That\'s correct but misses the point of the problem.', '1 << h is 2^h, so a perfect tree of height h has (1 << h) − 1 nodes.'],
  code: `def countNodes(root):
    if not root:
        return 0
    lh = rh = 0
    node = root
    while node:                        # height along the left edge
        lh += 1; node = node.left
    node = root
    while node:                        # height along the right edge
        rh += 1; node = node.right
    if lh == rh:                       # perfect tree: 2^h - 1 nodes
        return (1 << lh) - 1
    return 1 + countNodes(root.left) + countNodes(root.right)`,
  examples: [
    { label: '6 nodes', input: { root: [1, 2, 3, 4, 5, 6] } },
    { label: 'Perfect', input: { root: [1, 2, 3, 4, 5, 6, 7] } },
    { label: '10 nodes', input: { root: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const lv = t.toLevel()
    if (lv.some((v, i) => v === null && lv.slice(i).some((w) => w !== null))) throw new Error('the tree must be complete (no gaps before the last node in level order)')
    const { frames, push } = recorder()
    const done: Record<number, Tone> = {}
    const count = (id: number | null): number => {
      if (id === null) return 0
      let lh = 0, rh = 0
      const edge: number[] = []
      for (let n: number | null = id; n !== null; n = t.nodes[n].left) { lh++; edge.push(n) }
      for (let n: number | null = id; n !== null; n = t.nodes[n].right) { rh++; edge.push(n) }
      const tones = { ...done, ...Object.fromEntries(edge.map((e) => [e, 'compare'])), [id]: 'active' } as Record<number, Tone>
      if (lh === rh) {
        const sub: number[] = []; const walk = (n: number | null) => { if (n !== null) { sub.push(n); walk(t.nodes[n].left); walk(t.nodes[n].right) } }; walk(id)
        sub.forEach((s) => (done[s] = 'found'))
        push({ note: `At ${t.nodes[id].val}: left height ${lh} = right height ${rh}, so this subtree is perfect with 2^${lh} − 1 = ${(1 << lh) - 1} nodes.`, line: 12, trees: [t.snap({ tones: { ...done } })] })
        return (1 << lh) - 1
      }
      push({ note: `At ${t.nodes[id].val}: left height ${lh} ≠ right height ${rh}. Count this node and recurse into both children.`, line: 13, trees: [t.snap({ tones })] })
      done[id] = 'found'
      return 1 + count(t.nodes[id].left) + count(t.nodes[id].right)
    }
    const res = count(t.root)
    push({ note: `${res} nodes.`, line: 13, trees: [t.snap({ tones: done })], vars: { result: res } })
    return frames
  },
}
