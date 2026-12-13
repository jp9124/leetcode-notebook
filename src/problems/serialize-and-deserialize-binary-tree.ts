import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack, parseTree, Tree } from '../viz/tree'

export const codec: Problem = {
  id: 297,
  slug: 'serialize-and-deserialize-binary-tree',
  title: 'Serialize and Deserialize Binary Tree',
  difficulty: 'Hard',
  category: 'Tree',
  prompt: 'Design `serialize(root)` that turns a binary tree into a string, and `deserialize(data)` that turns that string back into the identical tree.',
  intuition: 'A preorder list of values alone is ambiguous, because it loses the shape. Writing a "#" marker for every missing child fixes that: the string now says exactly where each subtree ends. Deserializing runs the same preorder recursion, reading tokens in the same order they were written.',
  steps: [
    'serialize: preorder DFS. Write the value for a node and "#" for None.',
    'Join the tokens with commas.',
    'deserialize: split the string into a token stream. `build()` reads one token: "#" gives None; otherwise make a node, then build its left and its right child.',
  ],
  time: 'O(n) for both directions',
  space: 'O(n) for the string, plus O(h) recursion',
  concepts: ['dfs-recursion', 'iter-next', 'binary-tree'],
  pitfalls: [
    'Without the null markers, [1, 2] and [1, null, 2] would serialise to the same string.',
    'Use a delimiter. Without one, multi-digit and negative numbers can\'t be told apart.',
  ],
  code: `class Codec:
    def serialize(self, root):
        out = []
        def walk(node):
            if not node:
                out.append('#')
                return
            out.append(str(node.val))
            walk(node.left)
            walk(node.right)
        walk(root)
        return ','.join(out)

    def deserialize(self, data):
        vals = iter(data.split(','))
        def build():
            v = next(vals)
            if v == '#':
                return None
            node = TreeNode(int(v))
            node.left = build()
            node.right = build()
            return node
        return build()`,
  examples: [
    { label: 'Classic', input: { root: [1, 2, 3, null, null, 4, 5] } },
    { label: 'Lopsided', input: { root: [5, 3, null, 2, 4] } },
  ],
  visualize(input) {
    const t = parseTree(input, 'root', 7, true)
    const { frames, push } = recorder()
    const calls: string[] = []
    const tones: Record<number, Tone> = {}
    const out: string[] = []
    const ser = (note: string, line: number, hot?: 'push' | 'pop') =>
      push({ note, line, trees: [t.snap({ label: 'original', tones })], aux: [{ kind: 'list', label: 'out', items: out }, callStack(calls, hot)] })
    ser('serialize: preorder walk, writing "#" for every missing child.', 3)
    const walk = (id: number | null) => {
      calls.push(`walk(${t.val(id)})`)
      if (id === null) { out.push('#'); ser('None → write "#".', 6, 'push'); calls.pop(); return }
      tones[id] = 'active'
      out.push(String(t.nodes[id].val))
      ser(`Write ${t.nodes[id].val}, then its left subtree, then its right.`, 8, 'push')
      tones[id] = 'muted'
      walk(t.nodes[id].left)
      walk(t.nodes[id].right)
      calls.pop()
    }
    walk(t.root)
    const data = out.join(',')
    ser(`Serialized: "${data}"`, 12)

    const tokens = [...out]
    const b = new Tree()
    const bt: Record<number, Tone> = {}
    let pos = 0
    const des = (note: string, line: number, hot?: 'push' | 'pop', tok?: number) =>
      push({
        note, line,
        array: { label: 'tokens', values: tokens, pointers: pos < tokens.length ? { next: pos } : {}, tones: Object.fromEntries(tokens.map((_, i) => [i, i === tok ? 'active' : i < pos ? 'muted' : undefined]).filter(([, v]) => v)) },
        trees: [b.snap({ label: 'rebuilt', tones: bt })],
        aux: [callStack(calls, hot)],
      })
    des('deserialize: split the string into a token stream.', 15)
    const build = (parent: number | null, side: 'left' | 'right' | null) => {
      calls.push('build()')
      const tok = pos
      const v = tokens[pos++]
      if (v === '#') { des(`Read "#": this child is None.`, 19, 'push', tok); calls.pop(); return }
      const id = b.add(Number(v))
      if (parent === null) b.root = id
      else b.nodes[parent][side!] = id
      bt[id] = 'active'
      des(`Read ${v}: create a node${parent !== null ? ` as ${b.val(parent)}'s ${side} child` : ' (the root)'}. Next, build its left child.`, 20, 'push', tok)
      bt[id] = 'compare'
      build(id, 'left')
      build(id, 'right')
      bt[id] = 'found'
      des(`${v}'s subtree is complete.`, 23, 'pop')
      calls.pop()
    }
    build(null, null)
    des('Every token consumed: the rebuilt tree matches the original.', 24)
    frames[frames.length - 1].vars = { result: `"${data}"` }
    return frames
  },
}
