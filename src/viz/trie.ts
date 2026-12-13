import type { Tone, TrieNode, TrieState } from '../types'

export class TrieBuilder {
  nodes: Record<number, TrieNode & { word?: string | null }> = { 0: { ch: '', end: false, kids: [] } }
  private n = 1
  child(id: number, ch: string): number | undefined {
    return this.nodes[id].kids.find((k) => this.nodes[k].ch === ch)
  }
  add(id: number, ch: string, sorted = true): number {
    const k = this.n++
    this.nodes[k] = { ch, end: false, kids: [] }
    this.nodes[id].kids.push(k)
    if (sorted) this.nodes[id].kids.sort((a, b) => this.nodes[a].ch.localeCompare(this.nodes[b].ch))
    return k
  }
  snap(label?: string, tones: Record<number, Tone> = {}, tags: Record<string, number> = {}): TrieState {
    return { label, tones, tags, nodes: this.nodes }
  }
}

export function opsList(input: any, allowed: string[], maxOps = 10): [string, string][] {
  const v = input?.ops
  if (!Array.isArray(v) || v.length < 1 || v.length > maxOps || !v.every((o) => Array.isArray(o) && o.length === 2 && allowed.includes(o[0]) && typeof o[1] === 'string' && /^[a-z.]{1,7}$/.test(o[1])))
    throw new Error(`"ops" must be 1–${maxOps} pairs like ["${allowed[0]}", "word"], using only lowercase words up to 7 letters (ops: ${allowed.join(', ')})`)
  return v
}

/** A backtracking decision tree: nodes are appended in exploration order. */
export class DecisionTree extends TrieBuilder {
  constructor(rootLabel = '·') {
    super()
    this.nodes[0].ch = rootLabel
  }
  branch(id: number, label: string) {
    return this.add(id, label, false)
  }
}

/** Shared frame helper for backtracking problems drawn as decision trees. */
export function treeTones(path: number[], done: Record<number, Tone>): Record<number, Tone> {
  const t: Record<number, Tone> = { ...done }
  path.forEach((p, i) => (t[p] = i === path.length - 1 ? (done[p] ?? 'active') : 'compare'))
  return t
}
