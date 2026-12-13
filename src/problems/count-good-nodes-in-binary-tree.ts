import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree } from '../viz/tree'

export const goodNodes: Problem = {
  id: 1448,
  slug: 'count-good-nodes-in-binary-tree',
  title: 'Count Good Nodes in Binary Tree',
  difficulty: 'Medium',
  category: 'Trees',
  prompt: 'A node is "good" if no node on the path from the root to it has a greater value. Count the good nodes.',
  intuition: 'Carry the largest value seen on the way down. A node is good when its value is at least that maximum. Then pass the updated maximum to its children. This is a preorder DFS where the path information travels down as an argument.',
  steps: ['dfs(node, best): good = 1 if node.val ≥ best.', 'best = max(best, node.val).', 'Return good + the counts from both children.'],
  time: 'O(n)',
  space: 'O(h)',
  concepts: ['dfs-recursion', 'binary-tree'],
  pitfalls: ['Use ≥, not >: a node equal to the path maximum still counts. The root is always good.'],
  code: `def goodNodes(root):
    def dfs(node, best):           # best = max value on the path from root
        if not node:
            return 0
        good = 1 if node.val >= best else 0
        best = max(best, node.val)
        return good + dfs(node.left, best) + dfs(node.right, best)
    return dfs(root, root.val)`,
  examples: [{ label: 'Classic', input: { root: [3, 1, 4, 3, null, 1, 5] } }, { label: 'Ties', input: { root: [3, 3, null, 4, 2] } }],
  visualize(input) {
    const t = parseTree(input, 'root', 15)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const badges: Record<number, string> = {}
    let count = 0
    const snap = (note: string, line: number, hot?: 'push' | 'pop') => push({ note, line, trees: [t.snap({ tones, badges })], aux: [callStack(calls, hot)], vars: { good: count } })
    const dfs = (id: number | null, best: number) => {
      if (id === null) return
      const v = t.nodes[id].val as number
      calls.push(`dfs(${v}, max=${best})`)
      const good = v >= best
      if (good) count++
      tones[id] = good ? 'found' : 'muted'
      badges[id] = `max ${best}`
      snap(good ? `${v} ≥ path max ${best}: good node! (${count} so far)` : `${v} < path max ${best}: not good.`, 5, 'push')
      const nb = Math.max(best, v)
      dfs(t.nodes[id].left, nb)
      dfs(t.nodes[id].right, nb)
      calls.pop()
    }
    dfs(t.root, t.nodes[t.root!].val as number)
    snap(`${count} good nodes.`, 8)
    frames[frames.length - 1].vars = { result: count }
    return frames
  },
}
