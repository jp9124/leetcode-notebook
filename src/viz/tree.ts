import type { TNode, TreeState } from '../types'

export class Tree {
  nodes: Record<number, TNode> = {}
  root: number | null = null
  private count = 0

  add(val: number | string): number {
    const id = this.count++
    this.nodes[id] = { val, left: null, right: null }
    return id
  }

  get size() { return this.count }

  val(id: number | null) { return id === null ? 'None' : this.nodes[id].val }

  snap(o: Omit<TreeState, 'root' | 'nodes'> = {}): TreeState {
    return { root: this.root, nodes: this.nodes, ...o }
  }

  inorder(id = this.root, out: number[] = []): number[] {
    if (id === null) return out
    this.inorder(this.nodes[id].left, out)
    out.push(id)
    this.inorder(this.nodes[id].right, out)
    return out
  }

  /** Back to LeetCode's level-order array, trailing nulls trimmed (the form a judge prints). */
  toLevel(): (number | string | null)[] {
    const out: (number | string | null)[] = []
    const q: (number | null)[] = [this.root]
    while (q.length) {
      const id = q.shift()!
      out.push(id === null ? null : this.nodes[id].val)
      if (id !== null) q.push(this.nodes[id].left, this.nodes[id].right)
    }
    while (out.length && out[out.length - 1] === null) out.pop()
    return out
  }

  /** LeetCode level-order format: [3, 9, 20, null, null, 15, 7] */
  static fromLevel(vals: (number | null)[]): Tree {
    const t = new Tree()
    if (!vals.length || vals[0] === null) return t
    t.root = t.add(vals[0])
    const queue = [t.root]
    let i = 1
    while (queue.length && i < vals.length) {
      const id = queue.shift()!
      for (const side of ['left', 'right'] as const) {
        const v = vals[i++]
        if (v !== null && v !== undefined) {
          const c = t.add(v)
          t.nodes[id][side] = c
          queue.push(c)
        }
      }
    }
    return t
  }
}

export function parseTree(input: any, key: string, maxNodes = 15, allowEmpty = false): Tree {
  const v = input?.[key]
  if (!Array.isArray(v) || !v.every((x) => x === null || (typeof x === 'number' && Number.isFinite(x))))
    throw new Error(`"${key}" must be a level-order array like [3, 9, 20, null, null, 15, 7]`)
  const t = Tree.fromLevel(v)
  if (!allowEmpty && t.root === null) throw new Error(`"${key}" must not be empty`)
  if (t.size > maxNodes) throw new Error(`"${key}" can have at most ${maxNodes} nodes`)
  return t
}

export const callStack = (items: string[], hot?: 'push' | 'pop') => ({ kind: 'stack' as const, label: 'call stack', items, hot })
