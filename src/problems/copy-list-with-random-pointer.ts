import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const copyRandomList: Problem = {
  id: 138,
  slug: 'copy-list-with-random-pointer',
  title: 'Copy List with Random Pointer',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Each node has `next` and a `random` pointer to any node (or None). Return a deep copy, with every pointer pointing into the new list.',
  intuition: 'A random pointer can point forward to a node you haven\'t copied yet. Split the work into two passes. First create every copy and record original → copy in a dict. Then wire each copy\'s next and random through that dict. Mapping None → None removes the null checks.',
  steps: ['Pass 1: copies[node] = Node(node.val) for every node.', 'Pass 2: copies[node].next = copies[node.next]; copies[node].random = copies[node.random].', 'Return copies[head].'],
  time: 'O(n)',
  space: 'O(n) for the dict',
  concepts: ['hash-map', 'linked-list'],
  pitfalls: ['O(1)-space follow-up: interleave each copy right after its original (A → A\' → B → B\'), set random via original.random.next, then separate the two lists.'],
  code: `def copyRandomList(head):
    copies = {None: None}          # original -> copy
    node = head
    while node:                    # pass 1: create every copy
        copies[node] = Node(node.val)
        node = node.next
    node = head
    while node:                    # pass 2: wire next and random
        copies[node].next = copies[node.next]
        copies[node].random = copies[node.random]
        node = node.next
    return copies[head]`,
  examples: [{ label: 'Classic', input: { list: [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]] } }, { label: 'Self loops', input: { list: [[1, 1], [2, 1]] } }],
  visualize(input) {
    const L = input?.list
    if (!Array.isArray(L) || L.length < 1 || L.length > 7 || !L.every((x) => Array.isArray(x) && x.length === 2 && typeof x[0] === 'number' && (x[1] === null || (Number.isInteger(x[1]) && x[1] >= 0 && x[1] < L.length))))
      throw new Error('"list" must be [val, randomIndex | null] pairs')
    const vals = L.map((x: any[]) => x[0] as number)
    const rand = L.map((x: any[]) => x[1] as number | null)
    const n = vals.length
    const { frames, push } = recorder()
    const made: boolean[] = vals.map(() => false)
    const nextWired: boolean[] = vals.map(() => false)
    const randWired: boolean[] = vals.map(() => false)
    const snap = (note: string, line: number, i?: number) => push({
      note, line,
      chains: [
        { label: 'original', vals, pointers: i !== undefined ? { node: i } : {}, tones: i !== undefined ? { [i]: 'active' } : {} },
        { label: 'copies', vals: vals.map((v, k) => (made[k] ? `${v}'` : '·')), tones: Object.fromEntries(vals.map((_, k) => [k, (nextWired[k] && randWired[k] ? 'found' : made[k] ? 'compare' : 'muted') as Tone])) },
      ],
      aux: [
        { kind: 'row', label: 'original random → index', values: rand.map((r) => (r === null ? 'None' : r)), hot: i },
        { kind: 'row', label: 'copy random wired', values: vals.map((v, k) => (randWired[k] ? (rand[k] === null ? 'None' : `${vals[rand[k]!]}'`) : null)), hot: i },
        { kind: 'map', label: 'copies (original → copy)', entries: vals.flatMap((v, k) => (made[k] ? [[`#${k}:${v}`, `${v}'`] as [string, string]] : [])) },
      ],
    })
    snap('copies starts as {None: None}.', 2)
    for (let i = 0; i < n; i++) { made[i] = true; snap(`Pass 1: create a copy of ${vals[i]}.`, 5, i) }
    for (let i = 0; i < n; i++) {
      nextWired[i] = true
      snap(`Pass 2: ${vals[i]}'.next = copy of ${i + 1 < n ? vals[i + 1] : 'None'}.`, 9, i)
      randWired[i] = true
      snap(`${vals[i]}'.random = copy of ${rand[i] === null ? 'None' : `${vals[rand[i]!]} (index ${rand[i]})`}. The copy is guaranteed to exist already.`, 10, i)
    }
    snap('A fully independent copy.', 12)
    frames[frames.length - 1].vars = { result: JSON.stringify(L) }
    return frames
  },
}
