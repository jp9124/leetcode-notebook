import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const levelOrder: Problem = {
  id: 102,
  slug: 'binary-tree-level-order-traversal',
  title: 'Binary Tree Level Order Traversal',
  difficulty: 'Medium',
  category: 'Tree',
  prompt: 'Given the `root` of a binary tree, return its values level by level, from left to right: a list of lists, one per depth.',
  intuition: 'A queue hands nodes out in the order they went in, so children always wait behind the whole current level. The trick for grouping by level: at the start of each round, `len(q)` is exactly the number of nodes on the current level.',
  steps: [
    'Start with the root in a deque.',
    'Each round, take `len(q)` nodes off the front. Record their values and queue their children.',
    'The values from that round form one level. Repeat until the queue is empty.',
  ],
  time: 'O(n)',
  space: 'O(w): w = the widest level (up to ~n/2 for a full tree)',
  concepts: ['bfs', 'deque', 'binary-tree'],
  pitfalls: [
    'Read `len(q)` once before the inner loop. The queue grows while you process the level.',
    'list.pop(0) is O(n). Use deque.popleft().',
  ],
  code: `from collections import deque

def levelOrder(root):
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(level)
    return res`,
  examples: [
    { label: 'Classic', input: { root: [3, 9, 20, null, null, 15, 7] } },
    { label: 'Full', input: { root: [1, 2, 3, 4, 5, 6, 7] } },
    { label: 'Ragged', input: { root: [1, 2, 3, null, 4, 5, null, 6] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    let q: number[] = []
    let level: (string | number)[] = []
    const res: string[] = []
    const snap = (note: string, line: number, tags: Record<string, number> = {}, vars?: Record<string, any>) =>
      push({
        note, line, vars,
        trees: [t.snap({ tones, badges, tags })],
        aux: [
          { kind: 'list', label: 'q  (front → back)', items: q.map((id) => String(t.val(id))) },
          { kind: 'list', label: 'level', items: level.map(String) },
          { kind: 'list', label: 'res', items: res },
        ],
      })
    if (t.root === null) { push({ note: 'Empty tree: return [].', line: 5, vars: { result: '[]' } }); return frames }
    q = [t.root]
    tones[t.root] = 'compare'
    snap('Put the root in the queue.', 6)
    let depth = 0
    while (q.length) {
      level = []
      const size = q.length
      snap(`Level ${depth}: the queue holds exactly ${size} node${size > 1 ? 's' : ''}, all on this level.`, 9, {}, { 'len(q)': size })
      for (let k = 0; k < size; k++) {
        const id = q.shift()!
        const n = t.nodes[id]
        tones[id] = 'active'
        snap(`popleft() → ${n.val}.`, 10, { node: id })
        level.push(n.val)
        snap(`Add ${n.val} to this level.`, 11, { node: id })
        for (const [side, line] of [['left', 13], ['right', 15]] as const) {
          const c = n[side]
          if (c !== null) {
            q.push(c)
            tones[c] = 'compare'
            snap(`Queue its ${side} child ${t.val(c)} for the next level.`, line, { node: id })
          }
        }
        tones[id] = 'found'
        badges[id] = `L${depth}`
      }
      res.push(`[${level.join(', ')}]`)
      snap(`Level ${depth} done → [${level.join(', ')}].`, 16)
      depth++
    }
    level = []
    snap(`Queue empty. ${res.length} levels.`, 17, {}, { result: `[${res.join(', ')}]` })
    return frames
  },
}
