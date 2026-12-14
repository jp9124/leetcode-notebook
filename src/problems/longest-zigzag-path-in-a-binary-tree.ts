import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const longestZigZag: Problem = {
  id: 1372,
  slug: 'longest-zigzag-path-in-a-binary-tree',
  title: 'Longest ZigZag Path in a Binary Tree',
  difficulty: 'Medium',
  category: 'Binary Tree - DFS',
  prompt: 'A zigzag path starts anywhere and goes downward, alternating between left and right children. Its length is its number of edges. Return the longest zigzag path in the tree.',
  intuition: 'Each node needs just two numbers: the length of the zigzag that arrives at it by a left move, and by a right move. Stepping left from a node extends the zigzag that arrived by a right move (length right + 1) and starts fresh for the other direction. Stepping right does the mirror image.',
  steps: ['dfs(node, left, right), where the two numbers are the zigzag lengths arriving at node by a left and a right move.', 'best = max(best, left, right).', 'Go left with (right + 1, 0) and right with (0, left + 1).'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: ['A path can start at any node, not just the root. Resetting the other direction to 0 starts a new path automatically.', 'Length counts edges, so a single node has length 0.'],
  code: `def longestZigZag(root):
    best = 0
    def dfs(node, left, right):        # zigzag lengths arriving by a left / right move
        nonlocal best
        if not node:
            return
        best = max(best, left, right)
        dfs(node.left, right + 1, 0)   # going left extends a path that last went right
        dfs(node.right, 0, left + 1)
    dfs(root, 0, 0)
    return best`,
  examples: [
    { label: 'Right-heavy', input: { root: [1, null, 1, 1, 1, null, null, 1, 1, null, 1, null, null, null, 1] } },
    { label: 'Left-heavy', input: { root: [1, 1, 1, null, 1, null, null, 1, 1, null, 1] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}, badges: Record<number, string> = {}
    let best = 0, bestNode = -1
    const dfs = (id: number | null, left: number, right: number) => {
      if (id === null) return
      badges[id] = `L${left} R${right}`
      const nb = Math.max(left, right) > best
      if (nb) { best = Math.max(left, right); if (bestNode >= 0) tones[bestNode] = 'muted'; bestNode = id }
      tones[id] = nb ? 'found' : 'active'
      push({ note: `Arrived by a left move with length ${left}, by a right move with length ${right}.${nb ? ` New best: ${best}.` : ''}`, line: 7, trees: [t.snap({ tones: { ...tones }, badges: { ...badges } })], vars: { best } })
      if (!nb) tones[id] = 'muted'
      dfs(t.nodes[id].left, right + 1, 0)
      dfs(t.nodes[id].right, 0, left + 1)
    }
    dfs(t.root, 0, 0)
    push({ note: `The longest zigzag has ${best} edge${best === 1 ? '' : 's'}.`, line: 11, trees: [t.snap({ tones: bestNode >= 0 ? { [bestNode]: 'found' } : {}, badges })], vars: { result: best } })
    return frames
  },
}
