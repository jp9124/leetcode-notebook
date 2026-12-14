import type { ChainState, Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const partitionList: Problem = {
  id: 86,
  slug: 'partition-list',
  title: 'Partition List',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Rearrange a linked list so that all nodes with value < x come before nodes with value ≥ x, keeping the original relative order within each group.',
  intuition: 'Build two lists while walking the original: one for small nodes and one for big nodes, each with a dummy head and a tail pointer. Appending keeps each group in its original order. At the end, terminate the big list and attach it after the small list.',
  steps: ['small and big dummies, with tails s and b.', 'For each node: append it to small if val < x, otherwise to big.', 'b.next = None. s.next = big.next. Return small.next.'],
  time: 'O(n)',
  space: 'O(1): the nodes are relinked, not copied',
  concepts: ['linked-list', 'two-pointers'],
  pitfalls: ['Forgetting b.next = None leaves the last big node pointing at whatever followed it in the original list, which can create a cycle.'],
  code: `def partition(head, x):
    small = s = ListNode()
    big = b = ListNode()
    while head:
        if head.val < x:
            s.next = head; s = s.next
        else:
            b.next = head; b = b.next
        head = head.next
    b.next = None                      # the big list's tail may still point into small
    s.next = big.next
    return small.next`,
  examples: [
    { label: 'x = 3', input: { list: [1, 4, 3, 2, 5, 2], x: 3 } },
    { label: 'Short', input: { list: [2, 1], x: 2 } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 0, 10), x = integer(input, 'x', -200, 200)
    const { frames, push } = recorder()
    const small: number[] = [], big: number[] = []
    const chains = (i: number): ChainState[] => [{ label: 'original', vals: v, tones: { [i]: 'active' } }, { label: `small (< ${x})`, vals: [...small], tones: Object.fromEntries(small.map((_, k) => [k, 'found'])) }, { label: `big (≥ ${x})`, vals: [...big], tones: Object.fromEntries(big.map((_, k) => [k, 'compare'])) }]
    v.forEach((val, i) => {
      if (val < x) { small.push(val); push({ note: `${val} < ${x}: append it to the small list.`, line: 6, chains: chains(i) }) }
      else { big.push(val); push({ note: `${val} ≥ ${x}: append it to the big list.`, line: 8, chains: chains(i) }) }
    })
    const res = [...small, ...big]
    push({ note: 'End the big list and link it after the small list.', line: 11, chains: [{ vals: res, tones: { ...Object.fromEntries(small.map((_, k) => [k, 'found'])), ...Object.fromEntries(big.map((_, k) => [small.length + k, 'compare'])) } }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
