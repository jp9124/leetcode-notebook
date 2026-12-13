import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const reverseKGroup: Problem = {
  id: 25,
  slug: 'reverse-nodes-in-k-group',
  title: 'Reverse Nodes in k-Group',
  difficulty: 'Hard',
  category: 'Linked List',
  prompt: 'Reverse the nodes of a linked list k at a time. A final group with fewer than k nodes stays as it is. Use O(1) extra space.',
  intuition: 'Handle one group at a time. `group_prev` is the node just before the group. Walk k steps to find the group\'s last node (stop if there aren\'t k left). Reverse the group in place, starting `prev` at the node after the group, so the reversed group\'s tail is already linked to the rest. Then connect group_prev to the new head. The old first node is now the group\'s tail, and becomes the next group_prev.',
  steps: ['dummy → head; group_prev = dummy.', 'Find the k-th node. Fewer than k left → done.', 'Reverse the group with prev starting at group_next.', 'group_prev.next = kth; group_prev = the old first node.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['linked-list'],
  pitfalls: ['Starting prev at group_next (not None) is what keeps the reversed group connected to the rest of the list.'],
  code: `def reverseKGroup(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):                # find the k-th node of this group
            kth = kth.next
            if not kth:
                return dummy.next         # fewer than k left: done
        group_next = kth.next
        prev, curr = group_next, group_prev.next
        while curr is not group_next:     # reverse the group in place
            curr.next, prev, curr = prev, curr, curr.next
        first = group_prev.next           # old first is now the group's last
        group_prev.next = kth
        group_prev = first`,
  examples: [{ label: 'k = 2', input: { list: [1, 2, 3, 4, 5], k: 2 } }, { label: 'k = 3', input: { list: [1, 2, 3, 4, 5, 6, 7, 8], k: 3 } }],
  visualize(input) {
    const vals = numArray(input, 'list', 1, 9)
    const k = integer(input, 'k', 1, vals.length)
    const { frames, push } = recorder()
    const cur = ['D', ...vals] as (number | string)[]
    let gp = 0
    const snap = (note: string, line: number, tones: Record<number, Tone> = {}, ptrs: Record<string, number> = { group_prev: gp }) => push({ note, line, chains: [{ label: 'D = dummy', vals: cur, pointers: ptrs, tones: { 0: 'muted', ...tones } }], vars: { k } })
    snap('group_prev starts at the dummy.', 3)
    for (;;) {
      if (gp + k >= cur.length) { snap(`Only ${cur.length - 1 - gp} node${cur.length - 1 - gp === 1 ? '' : 's'} left (fewer than ${k}): leave them as they are.`, 9, Object.fromEntries(Array.from({ length: cur.length - 1 - gp }, (_, x) => [gp + 1 + x, 'muted' as Tone]))); break }
      const grp = Object.fromEntries(Array.from({ length: k }, (_, x) => [gp + 1 + x, 'active' as Tone]))
      snap(`The next group is ${cur.slice(gp + 1, gp + 1 + k).join(', ')}. kth = ${cur[gp + k]}.`, 7, grp, { group_prev: gp, kth: gp + k })
      const seg = cur.slice(gp + 1, gp + 1 + k).reverse()
      cur.splice(gp + 1, k, ...seg)
      snap(`Reversed in place: ${seg.join(', ')}. Its new tail already points to the next group.`, 13, Object.fromEntries(Array.from({ length: k }, (_, x) => [gp + 1 + x, 'found' as Tone])))
      gp += k
      snap(`Link group_prev to the new head. The old first node (${cur[gp]}) becomes the next group_prev.`, 16)
    }
    frames[frames.length - 1].vars = { result: `[${cur.slice(1).join(', ')}]` }
    return frames
  },
}
