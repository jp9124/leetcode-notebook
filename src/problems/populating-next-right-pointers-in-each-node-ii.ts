import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { parseTree } from '../viz/tree'

export const connectNextII: Problem = {
  id: 117,
  slug: 'populating-next-right-pointers-in-each-node-ii',
  title: 'Populating Next Right Pointers in Each Node II',
  difficulty: 'Medium',
  category: 'Binary Tree General',
  prompt: 'Set each node\'s `next` pointer to the node immediately to its right on the same level, or None at the end of a level. The tree is not necessarily perfect. Use O(1) extra space.',
  intuition: 'A queue-based BFS would be easy but uses O(width) space. Instead, use the next pointers already built: once a level is linked, it can be walked like a linked list. While walking level k, thread its children together into level k + 1\'s chain, using a dummy head and a tail pointer. The dummy\'s next is then the leftmost node of the next level.',
  steps: ['head = root.', 'For each level: dummy = tail = a new node. Walk the level via next, appending each existing child to tail.', 'head = dummy.next (the next level\'s leftmost node).'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['binary-tree', 'bfs', 'linked-list'],
  pitfalls: ['Children can be missing anywhere, so a node\'s next child may be several nodes to the right. The tail pointer handles that.', 'The dummy node avoids special-casing the first child of each level.'],
  code: `def connect(root):
    head = root                        # leftmost node of the current level
    while head:
        dummy = tail = Node(0)         # builds the next level's chain
        node = head
        while node:
            for child in (node.left, node.right):
                if child:
                    tail.next = child
                    tail = child
            node = node.next
        head = dummy.next
    return root`,
  examples: [
    { label: 'Gap', input: { root: [1, 2, 3, 4, 5, null, 7] } },
    { label: 'Uneven', input: { root: [1, 2, 3, 4, null, null, 5, 6, null, null, 7] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 15, true)
    const { frames, push } = recorder()
    const nxt: Record<number, number | null> = {}
    const badges = () => Object.fromEntries(Object.entries(nxt).map(([k, v]) => [Number(k), v === null ? '→ ∅' : `→ ${t.nodes[v].val}`]))
    let head = t.root
    while (head !== null) {
      let node: number | null = head, tail: number | null = null, first: number | null = null
      const level: number[] = []
      while (node !== null) {
        level.push(node)
        for (const child of [t.nodes[node].left, t.nodes[node].right]) {
          if (child === null) continue
          if (tail !== null) nxt[tail] = child; else first = child
          tail = child
          push({ note: `Walking the level, the parent ${t.nodes[node].val} has child ${t.nodes[child].val}. Append it to the next level's chain.`, line: 10, trees: [t.snap({ tones: { ...Object.fromEntries(level.map((x) => [x, 'compare'])), [node]: 'active', [child]: 'found' } as Record<number, Tone>, badges: badges() })] })
        }
        node = nxt[node] ?? null
      }
      if (tail !== null) nxt[tail] = null
      head = first
      if (head !== null) push({ note: `The next level starts at ${t.nodes[head].val}.`, line: 12, trees: [t.snap({ tones: { [head]: 'active' }, badges: badges() })] })
    }
    if (t.root !== null) nxt[t.root] = null
    const out: (number | string)[] = []
    let h = t.root
    while (h !== null) {
      let first: number | null = null, n: number | null = h
      while (n !== null) { out.push(t.nodes[n].val); if (first === null) first = t.nodes[n].left ?? t.nodes[n].right; n = nxt[n] ?? null }
      out.push('#'); h = first
    }
    push({ note: 'Every level is linked left to right (# marks a level end).', line: 13, trees: [t.snap({ badges: badges() })], vars: { result: JSON.stringify(out) } })
    return frames
  },
}
