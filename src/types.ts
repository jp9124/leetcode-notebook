export type Tone = 'active' | 'compare' | 'found' | 'muted' | 'bad'

export interface ArrayState {
  label?: string
  values: (number | string)[]
  tones?: Record<number, Tone>
  pointers?: Record<string, number>
  window?: [number, number]
  bars?: boolean
}

export type Aux =
  | { kind: 'map'; label: string; entries: [string, string | number][]; hot?: string }
  | { kind: 'set'; label: string; items: (string | number)[]; hot?: string | number }
  | { kind: 'stack'; label: string; items: string[]; hot?: 'push' | 'pop' }
  | { kind: 'row'; label: string; values: (number | string | null)[]; hot?: number; index?: (number | string)[] }
  | { kind: 'list'; label: string; items: string[]; hot?: number[] }

/** Linked list: nodes stay in place, `next` holds index of next node (null = None). Pointers: -1 / n = None slots. */
export interface ListState {
  nodes: number[]
  next: (number | null)[]
  pointers: Record<string, number>
}

export interface TNode {
  val: number | string
  left: number | null
  right: number | null
}

/** Binary tree keyed by stable node ids, so layout changes (e.g. swaps) animate. */
export interface TreeState {
  label?: string
  root: number | null
  nodes: Record<number, TNode>
  tones?: Record<number, Tone>
  tags?: Record<string, number>
  badges?: Record<number, string>
}

export interface GridState {
  label?: string
  cells: (string | number | null)[][]
  /** keyed "r,c" */
  tones?: Record<string, Tone>
  pointers?: Record<string, [number, number]>
  rowHead?: (string | number)[]
  colHead?: (string | number)[]
}

export interface GraphState {
  label?: string
  nodes: (string | number)[]
  edges: [string | number, string | number][]
  directed?: boolean
  tones?: Record<string, Tone>
  /** keyed "a-b" */
  edgeTones?: Record<string, Tone>
  badges?: Record<string, string>
  tags?: Record<string, string | number>
  /** keyed "a-b" */
  weights?: Record<string, string | number>
  /** optional fixed layout in any coordinate units (scaled to fit); y grows upward */
  pos?: Record<string, [number, number]>
}

export interface IntervalState {
  label?: string
  items: [number, number][]
  tones?: Record<number, Tone>
  tags?: Record<number, string>
  range?: [number, number]
}

/** A singly linked list drawn left to right. Pointer index == vals.length means None. */
export interface ChainState {
  label?: string
  vals: (number | string)[]
  tones?: Record<number, Tone>
  pointers?: Record<string, number>
  cycleTo?: number
}

export interface TrieNode { ch: string; end: boolean; kids: number[] }
export interface TrieState {
  label?: string
  nodes: Record<number, TrieNode>
  tones?: Record<number, Tone>
  tags?: Record<string, number>
}

export interface Frame {
  note: string
  line?: number
  array?: ArrayState
  arrays?: ArrayState[]
  trees?: TreeState[]
  grids?: GridState[]
  graphs?: GraphState[]
  intervals?: IntervalState[]
  chains?: ChainState[]
  tries?: TrieState[]
  list?: ListState
  aux?: Aux[]
  vars?: Record<string, string | number | boolean>
}

export interface Example {
  label: string
  input: Record<string, unknown>
}

export interface Problem {
  id: number
  slug: string
  title: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  category: string
  prompt: string
  intuition: string
  steps: string[]
  time: string
  space: string
  code: string
  concepts: string[]
  pitfalls?: string[]
  examples: Example[]
  visualize: (input: any) => Frame[]
}

export interface Concept {
  id: string
  name: string
  kind: 'Data structure' | 'Technique' | 'Python built-in'
  summary: string
  body: string[]
  ops?: [string, string][]
  snippet: string
}
