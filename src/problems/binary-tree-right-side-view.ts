import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const rightSideView: Problem = {
  id: 199,
  slug: 'binary-tree-right-side-view',
  title: 'Binary Tree Right Side View',
  difficulty: 'Medium',
  category: 'Trees',
  prompt: 'Imagine standing to the right of a binary tree. Return the values you can see, from top to bottom.',
  intuition: 'You see exactly one node per level: the rightmost one. A level-order BFS processes each level left to right, so the last node popped on each level is the visible one.',
  steps: ['BFS with a queue, one level at a time (n = len(q)).', 'The node popped at i == n − 1 is the rightmost: record it.', 'Queue the left child, then the right child.'],
  time: 'O(n)',
  space: 'O(w)',
  concepts: ['bfs', 'deque', 'binary-tree'],
  pitfalls: ['The rightmost node isn\'t always a right child. A left child is visible if nothing on its level is further right.', 'DFS also works: visit right before left, and record the first node you reach at each new depth.'],
  code: `from collections import deque

def rightSideView(root):
    res, q = [], deque([root] if root else [])
    while q:
        n = len(q)
        for i in range(n):
            node = q.popleft()
            if i == n - 1:
                res.append(node.val)     # last node of the level = rightmost
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
    return res`,
  examples: [{ label: 'Classic', input: { root: [1, 2, 3, null, 5, null, 4] } }, { label: 'Left peeks out', input: { root: [1, 2, 3, 4, null, null, null, 5] } }],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    const res: string[] = []
    let q: number[] = t.root === null ? [] : [t.root]
    const snap = (note: string, line: number, node?: number) => push({ note, line, trees: [t.snap({ tones, tags: node !== undefined ? { node } : {} })], aux: [{ kind: 'list', label: 'q', items: q.map((id) => String(t.val(id))) }, { kind: 'list', label: 'res', items: res }] })
    snap('Start BFS from the root.', 4)
    let level = 0
    while (q.length) {
      const n = q.length
      snap(`Level ${level}: ${n} node${n > 1 ? 's' : ''}.`, 6)
      for (let i = 0; i < n; i++) {
        const id = q.shift()!
        if (i === n - 1) { res.push(String(t.val(id))); tones[id] = 'found'; snap(`${t.val(id)} is the last on level ${level}, so it is visible from the right.`, 10, id) }
        else { tones[id] = 'muted'; snap(`${t.val(id)} is hidden behind nodes further right.`, 8, id) }
        const nd = t.nodes[id]
        if (nd.left !== null) q.push(nd.left)
        if (nd.right !== null) q.push(nd.right)
      }
      level++
    }
    snap(`Visible: [${res.join(', ')}].`, 13)
    frames[frames.length - 1].vars = { result: `[${res.join(', ')}]` }
    return frames
  },
}
